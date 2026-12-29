#!/usr/bin/env node
/**
 * Commits and pushes local changes to origin/main.
 * Used by Cursor hooks and optional file watcher (npm run watch:sync).
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = process.cwd();
const STATE_DIR = join(ROOT, '.cursor');
const STATE_FILE = join(STATE_DIR, 'sync-state.json');
const LOG_FILE = join(STATE_DIR, 'sync.log');
const DEBOUNCE_MS = 15_000;
const TARGET_BRANCH = 'main';

// Only these paths are ever auto-committed. Anything else (a stray .env, a key, a
// scratch file) stays local until you commit it by hand.
const SYNC_PATHS = [
  'src',
  'public',
  'index.html',
  'package.json',
  'package-lock.json',
  'README.md',
  'vite.config.ts',
  'eslint.config.js',
  'tsconfig.json',
  'tsconfig.app.json',
  'tsconfig.node.json',
];

// Refuse to push if a staged file looks like a secret.
const SECRET_FILE = /(^|\/)(\.env(\..*)?|.*\.(pem|key|pfx|p12)|id_rsa.*|.*secret.*)$/is;

function isSynced(file) {
  return SYNC_PATHS.some((p) => file === p || file.startsWith(`${p}/`));
}

function log(message) {
  const line = `[sync] ${new Date().toISOString()} ${message}\n`;
  mkdirSync(STATE_DIR, { recursive: true });
  writeFileSync(LOG_FILE, line, { flag: 'a' });
  if (process.env.SYNC_VERBOSE === '1') {
    process.stderr.write(line);
  }
}

function readState() {
  if (!existsSync(STATE_FILE)) {
    return { lastRun: 0 };
  }
  try {
    return JSON.parse(readFileSync(STATE_FILE, 'utf8'));
  } catch {
    return { lastRun: 0 };
  }
}

function writeState(lastRun) {
  mkdirSync(STATE_DIR, { recursive: true });
  writeFileSync(STATE_FILE, JSON.stringify({ lastRun }));
}

// No shell: file names can contain $(...) or backticks, which a shell would execute.
function git(...args) {
  return runGit(args).trim();
}

function runGit(args, env = process.env, input) {
  return execFileSync('git', args, {
    cwd: ROOT,
    encoding: 'utf8',
    env,
    input,
    stdio: ['pipe', 'pipe', 'pipe'],
  });
}

// Commit exactly the inspected entries. Anything staged by hand outside SYNC_PATHS
// is left out of the commit and stays staged in the real index.
function commitWithout(files, messages) {
  const index = resolve(ROOT, git('rev-parse', '--git-path', 'sync-index'));
  const env = { ...process.env, GIT_INDEX_FILE: index };
  try {
    copyFileSync(resolve(ROOT, git('rev-parse', '--git-path', 'index')), index);
    runGit(
      ['--literal-pathspecs', 'reset', '-q', '--pathspec-from-file=-', '--pathspec-file-nul'],
      env,
      `${files.join('\0')}\0`,
    );
    runGit(['commit', ...messages], env);
  } finally {
    rmSync(index, { force: true });
  }
}

function main() {
  if (process.env.SYNC_DISABLE === '1') {
    log('skipped (SYNC_DISABLE=1)');
    return;
  }

  const force = process.argv.includes('--force');
  const now = Date.now();
  const { lastRun } = readState();

  if (!force && now - lastRun < DEBOUNCE_MS) {
    log('skipped (debounced)');
    return;
  }

  writeState(now);

  let branch;
  try {
    branch = git('rev-parse', '--abbrev-ref', 'HEAD');
  } catch (error) {
    log(`failed: not a git repository (${error.message})`);
    return;
  }

  if (branch !== TARGET_BRANCH) {
    log(`skipped (branch is ${branch}, expected ${TARGET_BRANCH})`);
    return;
  }

  if (existsSync(join(ROOT, '.git', 'MERGE_HEAD'))) {
    log('skipped (merge in progress)');
    return;
  }

  const porcelain = git('status', '--porcelain');
  if (!porcelain) {
    log('skipped (no changes)');
    return;
  }

  try {
    const existing = SYNC_PATHS.filter((p) => existsSync(join(ROOT, p)));
    // `git add -A` without any paths would stage the whole repository.
    if (existing.length > 0) {
      git('add', '-A', '--', ...existing);
    }
    // -z: git otherwise quotes non-ASCII names, and the closing quote defeats SECRET_FILE.
    const allStaged = runGit(['diff', '--cached', '--name-only', '--no-renames', '-z'])
      .split('\0')
      .filter(Boolean);
    const staged = allStaged.filter(isSynced);
    const outside = allStaged.filter((f) => !isSynced(f));
    if (outside.length > 0) {
      log(`left ${outside.length} staged file(s) outside synced paths for a manual commit`);
    }
    if (staged.length === 0) {
      log('skipped (no changes in synced paths)');
      return;
    }
    const risky = staged.filter((f) => SECRET_FILE.test(f));
    if (risky.length > 0) {
      git('--literal-pathspecs', 'reset', '-q', '--', ...risky);
      log(`refused: secret-looking files staged (${risky.join(', ')}); nothing pushed`);
      return;
    }
    // Staged names only, so names of unsynced local files never reach the public history.
    const body = staged.slice(0, 8).join('\n');
    const messages = ['-m', 'chore: auto-sync portfolio updates', '-m', body];
    if (outside.length > 0) {
      commitWithout(outside, messages);
    } else {
      git('commit', ...messages);
    }
    git('push', 'origin', TARGET_BRANCH);
    log('pushed to GitHub');
  } catch (error) {
    const detail = error.stderr?.toString().trim() || error.message;
    log(`failed: ${detail}`);
  }
}

main();
