# Design

## Sitemap and wireframes

The portfolio is a single-page website with eight main sections:

1. Home / Introduction
2. Education
3. Subjects
4. Activities and Achievements
5. Projects and Skills
6. Future Plans
7. Contact
8. Privacy Statement

The sitemap is documented in `diagrams/diagrams.md`.

The desktop layout uses a navigation area and clearly separated content sections. The mobile layout adapts to narrower screens, keeping text readable and navigation accessible.

The desktop and mobile layouts were reviewed in the browser. A separate visual wireframe was not created.

## UML diagrams

The website architecture and user navigation flow are represented using editable Mermaid diagrams in `diagrams/diagrams.md`.

## Architecture and page structure

The website uses HTML, CSS, and vanilla JavaScript with Vite as the development and build tool.

Main files:

- `index.html` — website structure and metadata.
- `src/main.js` — application behavior and language switching.
- `src/translations.js` — Kazakh, Russian, and English content.
- `src/style.css` — layout, colors, typography, and responsive styles.

## Navigation

The website uses section links to move between the eight portfolio sections. The active navigation item is updated according to the current section.

The Privacy section is included in the navigation.

## Language switching

The website supports Kazakh, Russian, and English. Visitors can switch languages using the language buttons.

The selected language changes the displayed content and the HTML language attribute.

## Storage

The website does not require a database or backend. Portfolio content and translations are stored in local project files.

No user accounts or authentication are implemented.

## Design decisions and trade-offs

### Decision 1: Single-page website

All portfolio sections are displayed on one page.

Advantages:
- Simple navigation.
- Easy to explore the portfolio.
- No additional page loading.

Trade-off:
- The page is longer than a multi-page website.

### Decision 2: Vanilla JavaScript instead of a framework

The website uses vanilla JavaScript rather than a large frontend framework.

Advantages:
- Fewer dependencies.
- Simpler project structure.
- Suitable for a small portfolio.

Trade-off:
- More functionality must be managed manually.

### Decision 3: Translation dictionary

Translations are stored in a separate JavaScript file.

Advantages:
- Easier to maintain three languages.
- Keeps content separate from application logic.

Trade-off:
- Every new text element must be translated into all supported languages.

## Reused components

The project uses shared navigation, language controls, and reusable section styling.

No external component library is required.