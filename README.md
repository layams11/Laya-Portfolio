# Laya | Portfolio

A responsive personal portfolio showcasing selected projects, technical skills, and professional background.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![Netlify](https://img.shields.io/badge/Deployed%20on-Netlify-00C7B7?style=flat&logo=netlify&logoColor=white)

**Live Demo:** [layams.netlify.app](https://layams.netlify.app/)

<!-- Add a screenshot later, then uncomment the line below:
![Portfolio Preview](./public/assets/preview.png)
-->

## Overview

This repository contains the source code for my personal portfolio website. It is designed to present my work clearly and give visitors a quick way to learn about my skills, view projects, and get in touch.

## Features

- Responsive layout optimized for mobile, tablet, and desktop
- Project showcase with descriptions and links to live demos and source code
- About and skills sections
- Fast load times with a lightweight Vite build
- Type-safe codebase written in TypeScript

## Tech Stack

- **Language:** TypeScript
- **Build Tool:** Vite
- **Hosting:** Netlify

## Getting Started

### Prerequisites

- Node.js v18 or later
- npm (included with Node.js)

### Installation

```bash
git clone https://github.com/layams11/Laya-Portfolio.git
cd Laya-Portfolio
npm install
```

### Environment Variables

If the project requires API keys, create a local environment file from the template:

```bash
cp .env.example .env.local
```

Update `.env.local` with your own values. Never commit this file.

### Run Locally

```bash
npm run dev
```

The app will be available at http://localhost:5173 by default.

## Available Scripts

- `npm run dev` : start the development server
- `npm run build` : create an optimized production build
- `npm run preview` : preview the production build locally

## Project Structure

```text
Laya-Portfolio/
├── public/
│   └── assets/        # Static images and media
├── src/               # Application source code
├── index.html         # Application entry point
├── vite.config.ts     # Vite configuration
├── tsconfig.json      # TypeScript configuration
└── package.json       # Dependencies and scripts
```

## Deployment

Build the site:

```bash
npm run build
```

Then deploy the generated `dist/` directory to Netlify, Vercel, or GitHub Pages.

## Contact

- **GitHub:** [@layams11](https://github.com/layams11)
- **LinkedIn:** [linkedin.com/in/laya-m-s](https://www.linkedin.com/in/laya-m-s/)
- **Email:** [layams09@gmail.com](mailto:layams09@gmail.com)

---

Designed and developed by Laya.
