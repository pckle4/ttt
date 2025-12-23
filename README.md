# Markdown to PDF Converter

A modern, serverless Markdown to PDF converter built with Next.js 15, React, and TypeScript. Features real-time preview and instant PDF generation.

## Features

- ✏️ **Live Markdown Editor** - Write markdown with real-time preview
- 📄 **PDF Generation** - Convert markdown to beautifully formatted PDFs
- ⬇️ **Instant Download** - Download generated PDFs automatically
- 🎨 **Styled Output** - Professional PDF styling with proper typography
- 🚀 **Serverless Backend** - API routes for PDF conversion
- 📱 **Responsive Design** - Works on desktop and mobile

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Markdown Parsing**: marked
- **PDF Generation**: Puppeteer (local) / Puppeteer-core + @sparticuz/chromium (serverless)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd md-to-pdf
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser.

## Usage

1. Write or paste your markdown content in the left editor panel
2. See the live preview on the right panel
3. Click "Download PDF" to generate and download your PDF

## Project Structure

```
md-to-pdf/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── convert/
│   │   │       └── route.ts    # Serverless PDF conversion API
│   │   ├── globals.css          # Global styles + prose styling
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Main page component
│   └── components/
│       └── MarkdownEditor.tsx   # Markdown editor component
├── next.config.ts               # Next.js configuration
├── package.json
└── README.md
```

## API Reference

### POST /api/convert

Converts markdown content to PDF.

**Request Body:**
```json
{
  "markdown": "# Your Markdown Content"
}
```

**Response:** PDF file (application/pdf)

## Deployment

### Deploy to Vercel

The app is optimized for Vercel deployment with serverless functions:

```bash
npm run build
vercel deploy
```

### Environment Variables

No environment variables required for basic functionality.

## License

MIT
