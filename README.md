# AI-Powered Freelance Portfolio Website

A futuristic, AI-first freelance portfolio website built with React, Tailwind CSS, and Framer Motion.

## Stack

- React + Vite
- Tailwind CSS
- Framer Motion
- Modular AI service + agent registry

## What This Build Is

A portfolio-style website (not a dashboard app) with one continuous scroll experience:

- Hero intro
- AI capabilities
- Featured projects with filters
- Freelance services
- Skills + experience + tech stack
- YouTube + Instagram social hub
- Contact/Hire section
- Floating AI chatbot assistant
- Resume-driven real profile data (Durga Prasad Ganta)
- Real social links:
  - YouTube: `https://www.youtube.com/@sinnihc`
  - Instagram: `https://www.instagram.com/sinnihc/`
  - LinkedIn: `https://www.linkedin.com/in/dpprasad/`

## Resume Data Source

- Resume parsed from `DP.pdf` and mapped to `src/data/portfolio.js`
- Includes:
  - Professional summary
  - Skills and tech stack
  - Experience timeline
  - Resume projects
  - Certifications and education

## AI Features

- Context-aware chatbot with streaming-style responses
- Agent architecture:
  - Portfolio Explainer Agent
  - Project Recommendation Agent
  - Client Qualification Agent
  - Resume/Skill Analyzer Agent
- Pro feature flags and upgrade modal UI

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment:

```bash
cp .env.example .env
```

3. Run locally:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
npm run preview
```

## Environment Variables

- `VITE_OWNER_NAME`
- `VITE_OWNER_TITLE`
- `VITE_AI_MODE` (`mock` or `api`)
- `VITE_AI_API_URL`
- `VITE_OPENAI_MODEL`
- `VITE_ENABLE_PRO`

## Deployment

- Build command: `npm run build`
- Output directory: `dist`
- Deployable on Vercel / Netlify

If using real OpenAI calls, keep API keys on a backend/serverless layer.
