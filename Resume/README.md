# Resume

A simple, clean, ATS-friendly resume built with React and Vite, formatted for screen reading and 1-page Print-to-PDF export.

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Updating Resume Content

Edit `RESUME_DATA` in `src/data/resumeData.js` to update contact details, summary, skills, certifications, projects, or education. Layout and `@media print` styles live in `src/App.css`.

## Project Structure

```text
src/
├── data/
│   └── resumeData.js   # Resume content
├── App.css             # Layout and print styles
├── App.jsx             # Resume page
└── main.jsx            # React entry point
```
