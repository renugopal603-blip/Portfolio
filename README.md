# Renugopal Y — Full-Stack Developer Portfolio

Personal portfolio website for **Renugopal Y** (Junior Full-Stack Developer), built with React, Vite, Tailwind CSS, Framer Motion, Lucide React Icons, and React Hook Form.

## Project Structure

- `public/resume/Renugopal_Y_Resume.pdf` — Resume PDF served for viewing and downloading (replace with your original PDF file anytime while keeping the same filename or updating `resumePath` in `src/data/portfolioData.js`).
- `public/favicon.svg` — Custom SVG favicon.
- `src/data/portfolioData.js` — Centralized configuration for personal info, summary, skills, experience, projects, education, certifications, and contact endpoint.
- `src/components/` — Reusable UI components (`Navbar`, `Footer`, `ResumeModal`, `ProjectCaseStudyModal`, `ProjectPreviewVisual`, `SectionHeader`, `Reveal`).
- `src/sections/` — Page sections (`HeroSection`, `AboutSection`, `SkillsSection`, `ExperienceSection`, `ProjectsSection`, `EducationSection`, `CertificationsSection`, `ContactSection`).
- `src/pages/PortfolioPage.jsx` — Main page composition.
- `src/hooks/` — Custom hooks (`useActiveSection`, `useScrollLock`).
- `src/utils/` — Helper functions (`downloadResumeFile`, `buildMailtoUrl`).
- `src/styles/theme.css` — Color palette tokens, typography, and surface utilities.

## Customization

1. **Profile Photograph**: Place your photo at `public/images/profile.jpg` and set `profileImage: '/images/profile.jpg'` in `src/data/portfolioData.js`.
2. **Project Screenshots**: Add images under `public/images/projects/` and set `thumbnail` / `screenshots` in `PROJECTS` inside `src/data/portfolioData.js`.
3. **Contact Form (Web3Forms)**: Get a free Access Key at [web3forms.com](https://web3forms.com/) and paste it into `SITE_CONFIG.web3formsAccessKey` in `src/data/portfolioData.js` (or set `VITE_WEB3FORMS_ACCESS_KEY` in `.env` / Vercel Environment Variables). Without a key, the form opens the visitor's email client via `mailto:`.
4. **Certificate File**: Place your certificate file under `public/certificates/` and set `certificateUrl` in `CERTIFICATIONS`.

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Deployment

Configured for Vercel via `vercel.json`. Connect the repository or run `vercel` to deploy.
