# Noman Karim — Developer Portfolio

![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shieldsields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

Premium personal portfolio for Noman Karim — a Computer Science and Engineering undergraduate, software developer, and AI/ML enthusiast.

**Live portfolio:** https://nomankarim8.github.io/nomanakarim8-Portfolio/

## Highlights

- Cinematic, responsive hero with an original orbital visual system
- Functional developer terminal with command history and keyboard controls
- Global Ctrl/Cmd+K command palette with keyboard navigation
- Filterable and searchable Bento-style project showcase
- Structured project case-study dialogs with verified implementation details
- GitHub profile, repository, language, and public-event dashboard
- Cached GitHub API fallback with loading and unavailable states
- Dark, light, and system-theme support with persistent preferences
- Verified education, skills, project, and resume information
- ATS-friendly print-ready resume
- Accessible navigation, focus states, semantic structure, and reduced-motion support

## Technology

- React 19
- TypeScript
- Vite
- Framer Motion
- Lucide React
- Modern CSS
- GitHub REST API

## Project structure

```text
src/
├── App.tsx
├── main.tsx
└── styles.css

public/
├── icons/
└── images/

.github/workflows/
└── deploy.yml
```

## Local development

```bash
npm install
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The build output is generated in `dist/`.

## GitHub Pages deployment

The Vite base path is configured as `/nomanakarim8-Portfolio/`.

1. Push changes to the `main` branch.
2. Open **GitHub → Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. Use the included `.github/workflows/deploy.yml` workflow.

You can also trigger deployment manually through **Actions → Deploy portfolio to GitHub Pages → Run workflow**.

Do not change the Vite base path unless the repository name or hosting path changes.

## Resume
The ATS-friendly resume is available at:

- Web: `resume.html`
- PDF: `public/resume/Noman_Karim_Resume.pdf`
- DOCX: `public/resume/Noman_Karim_Resume.docx`
- Visual resume PDF: `public/resume/Noman_Karim_Visual_Resume.pdf`
- Extended CV PDF: `public/resume/Noman_Karim_Extended_CV.pdf`
- Extended CV: `extended-cv.html`
- Verification record: `RESUME_INFORMATION_REVIEW.md`
- Recruiter review: `RESUME_RECRUITER_REVIEW.md`
- ATS validation: `ATS_VALIDATION_REPORT.md`
- Change history: `RESUME_CHANGELOG.md`

Resume content is centralized in `src/data/resume.ts`. The public PDF is a one-page, text-selectable browser-generated document. Open `resume.html` to download or view the PDF, or use the print button for browser printing.

## Customization

- Update verified identity and skills in `src/data/careerProfile.ts`.
- Update resume-specific data in `src/data/resume.ts`.
- Update technical journal drafts in `src/data/journal.ts`.
- Update project cards and case studies in `src/App.tsx`.
- Update the visual system and responsive rules in `src/styles.css`.
- Replace or add portfolio assets in `public/images/`.
- Update browser metadata in `index.html`.
- Update the dedicated resume document in `resume.html`.

## Contact

- Email: karimnoman97@gmail.com
- GitHub: https://github.com/nomankarim8

## License

MIT License. See [license](license).
