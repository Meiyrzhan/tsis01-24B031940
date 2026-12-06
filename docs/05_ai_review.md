# AI Workflow and Agentic Review

## Context given to the agent

The AI assistant was given the assignment requirements and information about the student's portfolio, including education, hobbies, achievements, skills, and future interests.

The AI tools used were ChatGPT and Bolt.new.

The project involved planning, generating, reviewing, testing, and improving a multilingual personal portfolio website.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (file or test) |
|---|---|---|---|---|
| R-01 | Use a separate translation file for three languages | Accepted | Keeps translations organized and easier to maintain | `src/translations.js` |
| R-02 | Use vanilla JavaScript instead of TypeScript | Accepted | Matches the requested technology and keeps the project simple | `src/main.js` |
| R-03 | Add responsive layouts for mobile screens | Accepted | Makes the portfolio usable on different screen sizes | `src/style.css`; mobile browser check |
| R-04 | Fix the missing Privacy navigation link and incorrect active navigation highlighting | Corrected | The initial navigation behavior needed improvement before it was suitable | Navigation source code; manual browser check |
| R-05 | Add invented project examples to make the portfolio look more impressive | Rejected | Projects and achievements must represent real experience. No projects were supplied, so none were invented | Portfolio projects section |

## Review process

AI-generated content and code were reviewed before being used.

The student checked the website in a browser, reviewed the translations, tested navigation, and checked the mobile layout.

Suggestions were accepted, corrected, or rejected according to the assignment requirements and the accuracy of the personal information.