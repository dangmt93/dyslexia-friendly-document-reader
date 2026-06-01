# Dyslexia-Friendly Document Reader

A web-based accessibility platform designed to help dyslexic students read documents in a dyslexia-friendly, clean, and customisable environment.

Users can upload local PDF documents, and the platform reformats the content into a dyslexia-friendly reading interface directly within the browser.

---

# Features

## MVP Features

- Upload `.pdf` documents
- Dyslexia-friendly reading interface
- Adjustable reading settings, including font type, size, spacing, and theme
- Sentence highlighting
- Minimalistic and distraction-free UI
- Responsive web interface
- AI/document summarisation

## Planned Features

- Text-to-speech
- Saved user preferences
- Phonetic assistance
- Translation support
- Reading profiles
- Vocabulary difficulty highlighting

---

# Accessibility Considerations

This project aims to follow WCAG 2.1 AA accessibility principles.

Key accessibility considerations include:

- readable typography,
- adjustable sizes and spacing,
- themes with sufficient color contrast,
- keyboard accessibility,
- responsive design.

---

## Known Limitations

The current system does NOT fully support:

- scanned/ hand-written PDFs,
- image-based PDFs,
- complex multi-column layouts,
- tables/diagrams,
- OCR processing.

---

# Running the App with Next.js

## Prerequisites

- Node.js 20.x or later
- npm, pnpm or yarn package manager

## Installation
Fork or clone the repository to your local machine.

From the project root, install dependencies:

```bash
pnpm install
```

## Environment Variables

This project currently does not require any environment variables to run locally.

If environment variables are introduced later, add them to a local `.env.local` file in the project root.

## Development Server

Start the local development server:

```bash
pnpm dev
```

The app will run on:

`http://localhost:3000`

## Production Build and Run

Create an optimised production build:

```bash
pnpm build
```

Start the production server:

```bash
pnpm start
```

By default, the production server is also available at:

`http://localhost:3000`

