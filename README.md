# Komal Deep — AI / ML Engineer Portfolio

This is a React + TypeScript + Vite frontend. It is **not** a FastAPI application.

## Run locally (Windows PowerShell)

```powershell
cd D:\Projects\Portfolio
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:3000`).

Do not run `uvicorn app.main:app` for this project. There is no Python `app` package or FastAPI entry point in this frontend ZIP.

## Build for production

```powershell
npm run build
npm run preview
```

## Configure profile links

Edit `src/data/portfolioData.ts`, inside `PROFILE_DATA`:

- `github`: currently set to `https://github.com/KomalDeep355`
- `linkedin`: add your exact LinkedIn profile URL
- `devto`: add your exact Dev.to profile URL
- `resumeUrl`: add a public PDF URL if you want a direct resume download link
- `email`: verify that the displayed email is the one you want recruiters to use

The LinkedIn and Dev.to links are intentionally blank until the exact profile URLs are provided. No account credentials or OAuth tokens are required for ordinary public profile links.

## Resume

The resume modal currently supports printing / saving as PDF through the browser. For a direct PDF download button, add your final resume PDF under `public/resume.pdf` and configure a link in the portfolio.

## Content accuracy

The project descriptions and profile data have been rewritten to remove unsupported template claims. Review all project descriptions, employment details, dates, technologies and links before publishing. Add only metrics that you can demonstrate with a benchmark, test result, public demo or other evidence.

## Notes

- GitHub profile link is configured.
- LinkedIn and Dev.to profile URLs still need to be supplied.
- A real resume PDF has not been included in the uploaded source archive.
- The contact form uses the email flow in the existing frontend; verify the email address and test it in a browser before deployment.
