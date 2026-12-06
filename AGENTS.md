# AGENTS.md

## Project Overview

This repository contains a personal portfolio website created for TSIS #01 — Software Engineering.

The website presents the student's education, academic interests, activities, skills, projects, and future plans.

## Technology Stack

- HTML
- CSS
- Vanilla JavaScript
- Vite
- Bolt.new for AI-assisted website generation

## Development Instructions

- Use vanilla JavaScript. Do not introduce a frontend framework.
- Keep the project compatible with the existing Vite setup.
- Use clear and readable code.
- Keep website content separated from presentation where practical.
- Preserve the existing responsive layout.
- Support Kazakh, Russian, and English.
- Ensure all visible text is translated when changing website content.
- Avoid unnecessary dependencies.

## Quality Requirements

Before completing changes:

1. Run `npm install` if dependencies need to be installed.
2. Run `npm run build`.
3. Check that navigation links work.
4. Check that language switching works.
5. Check the layout on desktop and mobile.
6. Check that no private credentials or secrets are included.

## Documentation

- Keep project documentation updated in the `docs/` directory.
- Store AI conversation records in the `ai/` directory.
- Keep the final submission files in the `submission/` directory.
- Update documentation when implementation decisions or project features change.
- Do not describe unverified tests as successful.

## AI-Assisted Development

- AI tools may assist with planning, coding, debugging, and documentation.
- Review generated code before accepting it.
- Do not accept fabricated personal information, achievements, or project details.
- Record meaningful AI interactions in the `ai/` directory.
- Document important AI suggestions and the student's decisions in `docs/05_ai_review.md`.
- The student is responsible for reviewing and verifying the final result.

## Privacy and Security

- Never commit passwords, API keys, tokens, or private credentials.
- Do not include unnecessary personal information.
- Review public contact information before publishing.
- Keep `.env` files out of version control.
- Ensure public deployment uses HTTPS.

## Git Instructions

- Use meaningful commit messages.
- Keep the `main` branch stable.
- Do not commit `node_modules/`, build output, or temporary files.
- Check `git status` before committing.
- Review changes before pushing to GitHub.

## Final Submission

The `submission/` directory should contain:

- `01_Report.pdf`
- `02_Source.txt`
- `03_AI_Evidence.pdf`
- `04_Demo.txt`
- `05_presentation.pptx`

The `submission.json` file must contain accurate student information, repository URL, website URL, platform information, and release details.

Do not invent missing information or claim that deployment and testing are complete without verification.