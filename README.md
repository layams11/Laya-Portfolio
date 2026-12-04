<div align="center">
Laya | Portfolio
Live Link: https://layams.netlify.app/

A responsive personal portfolio showcasing selected projects, technical skills, and professional background.
</div>
Table of Contents
Overview
Features
Tech Stack
Getting Started
Available Scripts
Project Structure
Deployment
Contact
Overview

This repository contains the source code for my personal portfolio website. It is designed to present my work clearly and give visitors a quick way to learn about my skills, view projects, and get in touch.

<!-- Add a screenshot at public/assets/preview.png, then uncomment the line below --> <!-- ![Portfolio Preview](./public/assets/preview.png) -->
Features
Responsive layout optimized for mobile, tablet, and desktop
Project showcase with descriptions and links to live demos and source code
About and skills sections
Fast load times with a lightweight Vite build
Type-safe codebase written in TypeScript
Tech Stack
Category	Technology
Language	TypeScript
Build Tool	Vite
Styling	Add here (e.g., Tailwind CSS, CSS Modules)
Framework	Add here (e.g., React)
Hosting	Add here (e.g., Vercel, Netlify)
Getting Started
Prerequisites
Node.js v18 or later
npm (included with Node.js)
Installation
bash
git clone https://github.com/layams11/Laya-Portfolio.git
cd Laya-Portfolio
npm install
Environment Variables

If the project requires API keys, create a local environment file from the provided template:

bash
cp .env.example .env.local

Then update .env.local with your own values. Never commit this file.

Run the Development Server
bash
npm run dev

The app will be available at http://localhost:5173 by default.

Available Scripts
Command	Description
npm run dev	Start the development server
npm run build	Create an optimized production build
npm run preview	Preview the production build locally
Project Structure
Laya-Portfolio/
├── public/
│   └── assets/        # Static images and media
├── src/               # Application source code
├── index.html         # Application entry point
├── vite.config.ts     # Vite configuration
├── tsconfig.json      # TypeScript configuration
└── package.json       # Dependencies and scripts
Deployment

The project can be deployed to any static hosting provider. Build the site with:

bash
npm run build

Then deploy the generated dist/ directory to a platform such as Vercel, Netlify, or GitHub Pages.

Contact

Laya

GitHub: @layams11
LinkedIn: https://www.linkedin.com/in/laya-m-s/
Email: layams09@gmail.com
<div align="center">

Designed and developed by Laya

</div>
