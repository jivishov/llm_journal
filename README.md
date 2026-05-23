# LLM Journal — From GPT-4 to Robotics

A static portfolio site documenting 2.5 years of building with Large Language Models (Nov 2023 – Mar 2026).

## Structure

```
├── index.html              # Landing page with timeline and project index
├── css/style.css           # All styles
├── js/main.js              # Scroll animations, nav highlighting
├── articles/               # Individual project case studies
│   ├── rag-biomedical.html
│   ├── measles-chatbot.html
│   └── ...
└── assets/
    ├── images/             # Screenshots, diagrams
    └── demos/              # Embedded interactive elements
```

## Adding a New Article

1. Copy an existing article from `articles/` as a template
2. Update the content sections: Problem, Approach, Implementation, Outcomes, Lessons
3. Add a project card to `index.html` under the appropriate phase section
4. Update the series navigation links (prev/next) in adjacent articles

## Deployment

This site is deployed via GitHub Pages from the `main` branch.

## Local Development

Open `index.html` directly in a browser. No build step required.

For a local server (better for testing relative paths):

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`
