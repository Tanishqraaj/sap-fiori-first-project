# SAP Fiori + CAP: Student Management (First Project)

This repository is a beginner SAP project built with:
- **SAP CAP (backend)** for OData service
- **SAP Fiori elements (frontend)** for List Report + Object Page
- **SQLite** as local development database

The app shows a list of students and opens each student in a detail page.

## What is inside

| Folder / File | Purpose |
|---|---|
| `db/schema.cds` | Data model (`Students` entity) |
| `db/data/college-Students.csv` | Sample student records |
| `srv/StudentService.cds` | OData service exposing `Students` |
| `app/project_student/` | SAP Fiori elements UI application |
| `package.json` | CAP scripts and workspace config |

## Data model

`Students` entity fields:
- `ID` (key)
- `NAME`
- `Department`
- `CGPA`
- `Email`

## Service endpoint

When running locally, OData V4 service is available at:

`http://localhost:4004/odata/v4/student/`

## Run locally

### 1. Prerequisites
- Node.js LTS
- npm

### 2. Install dependencies
```bash
npm install
```

### 3. Start CAP server
```bash
npm start
```

### 4. Open the Fiori app
```text
http://localhost:4004/project_student/webapp/index.html
```

## Useful scripts

From root `package.json`:
- `npm start` → starts CAP server (`cds-serve`)
- `npm run watch-project_student` → opens app with `cds watch`

From `app/project_student/package.json`:
- `npm run deploy-config` → generate UI5 deploy config for Cloud Foundry

## Tech notes

- UI app type: **Fiori elements List Report V4**
- Main entity in UI: **Students**
- Local DB plugin: `@cap-js/sqlite`

---

This is my first SAP Fiori project, created for learning CAP + Fiori end-to-end development.
