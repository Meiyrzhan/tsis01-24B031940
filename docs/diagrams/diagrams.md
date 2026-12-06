# Website Diagrams

## 1. Website Sitemap

```mermaid
flowchart TD
    A[Personal Portfolio Website]
    A --> B[Home / Introduction]
    A --> C[Education]
    A --> D[Subjects]
    A --> E[Activities and Achievements]
    A --> F[Projects and Skills]
    A --> G[Future Plans]
    A --> H[Contact]
    A --> I[Privacy Statement]
    A --> J[Language Selector]
    J --> K[Kazakh]
    J --> L[Russian]
    J --> M[English]
```

## 2. Website Architecture

```mermaid
flowchart TD
    A[Browser]
    A --> B[index.html]
    B --> C[src/main.js]
    C --> D[src/translations.js]
    C --> E[src/style.css]
    C --> F[Portfolio Sections]
    D --> G[Kazakh Content]
    D --> H[Russian Content]
    D --> I[English Content]
    E --> J[Responsive Layout]
    F --> K[Introduction]
    F --> L[Education]
    F --> M[Subjects]
    F --> N[Activities]
    F --> O[Projects and Skills]
    F --> P[Future Plans]
    F --> Q[Contact and Privacy]
```

## 3. User Navigation Flow

```mermaid
flowchart TD
    A[Visitor opens website]
    A --> B[View introduction]
    B --> C{Choose an action}
    C --> D[Navigate to a section]
    C --> E[Change language]
    D --> F[Read portfolio information]
    E --> G[Display translated content]
    G --> F
    F --> H[Visit another section]
    H --> I[Read privacy statement]
```
