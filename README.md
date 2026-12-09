<div align="center">

# JDMatcher

**Free, 100% Private ATS Resume Checker — Instant Match Score, Red/Green Skills Diff, and Line-by-Line Bullet Rewrites**

[![Live App](https://img.shields.io/badge/Live_Application-GitHub_Pages-4f46e5?style=for-the-badge&logo=github)](https://shubhnamdeo.github.io/jdresume-ai/)
[![React](https://img.shields.io/badge/React-19-0b0d12?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite)](https://vite.dev/)
[![Privacy](https://img.shields.io/badge/Privacy-100%25_Client--Side-10b981?style=for-the-badge)](#privacy-and-local-processing)

<p>
  <strong>Live Site:</strong> <a href="https://shubhnamdeo.github.io/jdresume-ai/">shubhnamdeo.github.io/jdresume-ai</a> •
  <strong>Repository:</strong> <a href="https://github.com/Shubhnamdeo/jdresume-ai">github.com/Shubhnamdeo/jdresume-ai</a>
</p>

<p>
  <a href="#overview-and-key-capabilities">Overview</a> •
  <a href="#system-architecture">Architecture</a> •
  <a href="#ats-scoring-methodology">ATS Scoring</a> •
  <a href="#project-directory-structure">Project Structure</a> •
  <a href="#local-installation-and-setup">Local Setup</a> •
  <a href="#deployment">Deployment</a>
</p>

</div>

---

## Table of Contents

- [Overview and Key Capabilities](#overview-and-key-capabilities)
- [Privacy and Local Processing](#privacy-and-local-processing)
- [System Architecture](#system-architecture)
- [ATS Scoring Methodology](#ats-scoring-methodology)
- [Project Directory Structure](#project-directory-structure)
- [Local Installation and Setup](#local-installation-and-setup)
- [Deployment](#deployment)

---

## Overview and Key Capabilities

**JDMatcher** lets job seekers paste any job description, upload or paste their resume, and immediately see how well they match — without sign-ups, paywalls, or sending personal resume data to a backend server.

| Capability | Details |
| :--- | :--- |
| **Multi-Format Resume Upload** | Client-side parsing for `.pdf` (`pdfjs-dist`), `.docx` (`mammoth`), and `.txt` / `.md` files, plus direct text paste and inline editing |
| **ATS Match Score (0–100)** | Animated radial gauge with weighted sub-scores across Keyword Match, Impact & Metrics, ATS Formatting, and Role Alignment |
| **Red / Green Skills Diff** | Side-by-side comparison showing **Skills You Have** (green, with `JD` match badges) vs. **Missing Skills** (red, tagged Required vs. Preferred) |
| **1-Click Skill Copying** | Copy individual skill chips, **Copy Your Skills**, **Copy Missing**, or **Copy Combined Skills** formatted for your resume's Skills section |
| **Exactly What to Rewrite** | Line-by-line **Before → After** bullet rewrites anchored to your actual resume lines, replacing passive starters and weaving in missing JD keywords |
| **ATS Parseability Checklist** | 5-point check for Contact & Links, Experience Section, Skills Section, Education Section, and Resume Length |
| **1-Click Sample Pairs** | Built-in *Senior Frontend Engineer* and *Product Manager* examples for instant testing |

### Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **UI Framework** | React 19 + TypeScript | Component architecture and strict static typing |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) | Responsive design system and diff color tokens |
| **PDF Extraction** | `pdfjs-dist` | Local browser-based PDF text extraction via Vite-bundled Web Worker |
| **DOCX Extraction** | `mammoth` | Local browser-based Word document text extraction |
| **Icons** | `lucide-react` | Crisp, consistent UI iconography |
| **Build & Hosting** | Vite 8 + GitHub Actions + GitHub Pages | Automated CI/CD static deployment |

---

## Privacy and Local Processing

All document parsing (`pdfjs-dist`, `mammoth`) and ATS keyword analysis run **100% locally inside your browser**. Your resume and job descriptions are never uploaded, logged, or stored on any external server.

---

## System Architecture

```mermaid
flowchart TD
    A["Job Description Text"] --> C["ATS Matching Engine (atsAnalyzer.ts)"]
    B["Resume Upload (.pdf / .docx / .txt) or Paste"] --> P["Client-Side Parser (resumeParser.ts)"]
    P --> C
    C --> D["Weighted ATS Score (0-100) + Sub-Scores"]
    C --> E["Skills & Keyword Diff (Green = Have, Red = Missing)"]
    C --> F["Before -> After Bullet & Skills Rewrites"]
    C --> G["5-Point ATS Section Checklist"]
```

---

## ATS Scoring Methodology

JDMatcher calculates the overall `0–100` score using four weighted signals:

| Signal | Weight | What It Evaluates |
| :--- | :---: | :--- |
| **Keyword Match** | `55%` | Weighted coverage of technical skills, domain terms, and soft skills (Required terms weighted higher than Preferred/Bonus) |
| **Impact & Metrics** | `15%` | Ratio of experience bullets containing quantified outcomes (`%`, `$`, `x`, user/latency/scale numbers) |
| **ATS Formatting** | `15%` | Presence of standard ATS-parseable sections (Contact, Experience, Skills, Education) and optimal word count |
| **Role Alignment** | `15%` | Seniority/title alignment between the job description and your resume |

---

## Project Directory Structure

```text
jdresume-ai/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions CI/CD -> GitHub Pages
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ResultsDashboard.tsx    # Score breakdown, Red/Green Skills Diff, Rewrites, Checklist
│   │   └── ScoreGauge.tsx          # Animated radial SVG ATS score gauge
│   ├── data/
│   │   └── samples.ts              # 1-click sample JD & resume pairs
│   ├── utils/
│   │   ├── atsAnalyzer.ts          # Skill dictionary, dynamic tech extractor, scoring & rewrite engine
│   │   └── resumeParser.ts         # Browser-side PDF, DOCX, and TXT text extractor
│   ├── App.tsx                     # Main JDMatcher workspace & upload UI
│   ├── index.css                   # Tailwind CSS v4 theme & typography
│   └── main.tsx                    # React entry point
├── index.html                      # Page metadata & Google Fonts
├── package.json
├── tsconfig.json
└── vite.config.ts                  # Vite + Tailwind v4 + relative base config
```

---

## Local Installation and Setup

### Prerequisites
- **Node.js** `20+` (tested on Node `24.15.0`)
- **npm** `10+`

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/Shubhnamdeo/jdresume-ai.git
cd jdresume-ai

# 2. Install dependencies
npm install

# 3. Start the local dev server
npm run dev
```

To create a production build locally:

```bash
npm run build
npm run preview
```

---

## Deployment

This repository includes an automated GitHub Actions workflow at `.github/workflows/deploy.yml`:

1. Every push to `main` installs dependencies (`npm ci`), builds the static bundle (`npm run build`), and uploads `./dist`.
2. `actions/deploy-pages@v4` publishes the build directly to **https://shubhnamdeo.github.io/jdresume-ai/**.
