# Vishal — Personal Portfolio

Personal portfolio website built with React, TypeScript, Tailwind CSS, and Vite.

## Deploying to GitHub Pages

This repository is pre-configured for **GitHub Pages** using a relative Vite base (`./`) and an automated GitHub Actions workflow (`.github/workflows/deploy.yml`).

1. Push this project to the `main` branch of your GitHub repository.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. GitHub will automatically run `npm run build` and publish the `dist/` folder to your live GitHub Pages URL.

## Customizing Content

All portfolio details are centralized in `src/data/portfolioData.ts`:

- **Profile Photo**: Replace `public/assets/aistudio/...` with your preferred image inside `public/assets/` and update `PROFILE_CONFIG.profileImageUrl`.
- **Resume PDF**: Place your resume PDF at `public/assets/Vishal_Resume.pdf` and set `PROFILE_CONFIG.resumePdfUrl` to `` `${import.meta.env.BASE_URL}assets/Vishal_Resume.pdf` ``.
- **Projects**: Add your GitHub repository links, live demo URLs, and screenshots in `PROJECTS_LIST`.
- **Contact Form on GitHub Pages**: GitHub Pages hosts static files without a backend server. By default, visitors on GitHub Pages get an instant pre-filled email button and one-click message copy. To receive form submissions directly without opening an email app, create a free form endpoint (e.g., Formspree) and paste it into `CONTACT_FORM_CONFIG.endpoint`.

## Local Development

```bash
npm install
npm run dev
```
