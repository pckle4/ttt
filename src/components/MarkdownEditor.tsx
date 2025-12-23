'use client';

import React, { useState, useCallback } from 'react';
import { marked } from 'marked';

interface MarkdownEditorProps {
  onConvert: (markdown: string) => Promise<void>;
  isLoading: boolean;
}

const defaultMarkdown = `# Welcome to Markdown to PDF Converter

## Features

- **Real-time Preview**: See your markdown rendered instantly
- **PDF Generation**: Convert your markdown to a downloadable PDF
- **Syntax Highlighting**: Support for code blocks

## Example Code

\`\`\`javascript
function greet(name) {
  console.log(\`Hello, \${name}!\`);
}
\`\`\`

## Lists

1. First item
2. Second item
3. Third item

### Unordered List

- Item A
- Item B
- Item C

## Blockquote

> This is a blockquote. It can span multiple lines and is great for highlighting important information.

## Table

| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |

---

*Start editing to see your changes!*
`;

export default function MarkdownEditor({ onConvert, isLoading }: MarkdownEditorProps) {
  const [markdown, setMarkdown] = useState(defaultMarkdown);
  const [preview, setPreview] = useState('');

  // Configure marked options
  React.useEffect(() => {
    marked.setOptions({
      breaks: true,
      gfm: true,
    });
    // Initial preview
    setPreview(marked.parse(markdown) as string);
  }, []);

  const handleMarkdownChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setMarkdown(value);
    setPreview(marked.parse(value) as string);
  }, []);

  const handleConvert = () => {
    onConvert(markdown);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header with Convert Button */}
      <div className="flex justify-between items-center mb-4 px-2">
        <h2 className="text-xl font-bold text-gray-800">Markdown to PDF Converter</h2>
        <button
          onClick={handleConvert}
          disabled={isLoading || !markdown.trim()}
          className={`px-6 py-2 rounded-lg font-semibold text-white transition-all duration-200 ${
            isLoading || !markdown.trim()
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800 shadow-lg hover:shadow-xl'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Generating...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Download PDF
            </span>
          )}
        </button>
      </div>

      {/* Editor and Preview Container */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 min-h-0">
        {/* Markdown Editor */}
        <div className="flex flex-col min-h-0">
          <label className="text-sm font-medium text-gray-600 mb-2 px-1">
            ✏️ Markdown Editor
          </label>
          <textarea
            value={markdown}
            onChange={handleMarkdownChange}
            className="flex-1 w-full p-4 border-2 border-gray-200 rounded-lg resize-none font-mono text-sm bg-gray-50 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all"
            placeholder="Enter your markdown here..."
          />
        </div>

        {/* Preview */}
        <div className="flex flex-col min-h-0">
          <label className="text-sm font-medium text-gray-600 mb-2 px-1">
            👁️ Live Preview
          </label>
          <div
            className="flex-1 p-4 border-2 border-gray-200 rounded-lg overflow-auto bg-white prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: preview }}
          />
        </div>
      </div>
    </div>
  );
}
