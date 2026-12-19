# 🚀 NJ van As - Personal Portfolio

> **Senior Cloud & Microsoft 365 Engineer · Security & Infrastructure at Scale**

Welcome to my personal portfolio website! This is where I showcase my professional journey, technical projects, and expertise in cloud infrastructure, Microsoft 365, and cybersecurity.

## 🌟 About This Site

This portfolio serves as a comprehensive showcase of my:
- **Professional Experience** in cybersecurity and IT infrastructure
- **Technical Projects** demonstrating my development skills
- **Expertise** in identity & access management and cloud solutions
- **Personal Journey** from South Africa to the Netherlands

## 🛠️ Built With

- **React** + **TypeScript** for robust frontend development
- **Tailwind CSS** for modern, responsive design
- **Vite** for fast development and optimized builds
- **GitHub Actions** for automated deployment

## Auto-sync to GitHub

Edits in this repo can be pushed to `main` automatically so GitHub Actions deploys the live site.

| Method | When it runs |
|--------|----------------|
| **Cursor hooks** (`.cursor/hooks.json`) | After agent file edits and when an agent turn finishes |
| **`npm run watch:sync`** | While the terminal is open, watches `src/`, `public/`, and `index.html` |
| **`npm run sync`** | One-off commit and push |

**Requirements:** Git must be able to push to `origin` without prompts (Git Credential Manager or `gh auth login`). Only changes on `main` are synced.

To pause auto-sync temporarily: `set SYNC_DISABLE=1` (Windows) or `export SYNC_DISABLE=1` (macOS/Linux).

Logs: `.cursor/sync.log` (gitignored).

Auto-sync only commits `src/`, `public/`, `index.html`, the package files, README and build config. Anything else, such as new scripts or workflow changes, has to be committed by hand. It also refuses to push if a staged file looks like a secret (`.env*`, `*.pem`, `*.key`, `*secret*`).

## 🎯 What You'll Find

### 💼 Professional Experience
- **More than a decade** in IT infrastructure and cybersecurity
- **Current Role:** Senior Cloud/Microsoft 365 Engineer at DeLorentz & Partners (Dec 2025 - Present)
- **Previous Roles:** Workspace Administrator, User Authentication & Authorization Specialist, IT Servicedesk, IT Coordinator/Manager
- Specialization in **Azure identity solutions** and **access management**
- Experience with **hybrid cloud environments** and **compliance frameworks**
- Expertise in **PowerShell automation**, **Intune & Autopilot**, and **Conditional Access**

### 🔧 Featured Projects
- **Maintenance Tool** - All-in-one maintenance utility for routine scripts and performance optimization
- **This Website** - Personal portfolio showcasing versatility with modern web technologies
- **Access Management Tool** - Comprehensive solution for managing access requests to IT systems
- **Typing Speed Test** - Fun web application to test typing skills and WPM
 - **GymBroRecipes** - High-protein recipe and meal planning app for gym enthusiasts

### 🌍 Current Focus
- **Microsoft 365 & Azure** at DeLorentz & Partners (60+ organizations, 40+ tenants)
- **Identity, security & automation**—Entra ID, Conditional Access, threat detection
- **Third-line expert** on migrations, hardening, and scalable cloud infrastructure

## 🚀 Live Site

[![This Site is Live](https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge)](https://njvanas.github.io)

**Visit:** [njvanas.github.io](https://njvanas.github.io)

## 📊 Project Status

[![Deploy to GitHub Pages](https://github.com/njvanas/njvanas.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/njvanas/njvanas.github.io/actions/workflows/deploy.yml)
[![CodeQL Advanced](https://github.com/njvanas/njvanas.github.io/actions/workflows/codeql.yml/badge.svg)](https://github.com/njvanas/njvanas.github.io/actions/workflows/codeql.yml)

## 🤝 Connect With Me

- **LinkedIn:** [njvanas](https://linkedin.com/in/njvanas)
- **Email:** njvanas@duck.com
- **Location:** Hilversum, Netherlands

---

*This portfolio represents my commitment to continuous learning, technical excellence, and professional growth in the ever-evolving field of cybersecurity and IT infrastructure.*
