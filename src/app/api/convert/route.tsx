import { NextRequest, NextResponse } from 'next/server';
import { marked, Tokens } from 'marked';
import ReactPDF, { Document, Page, Text, View, StyleSheet, Link } from '@react-pdf/renderer';
import React from 'react';

// Configure marked
marked.setOptions({
  breaks: true,
  gfm: true,
});

// PDF Styles
const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
    fontFamily: 'Helvetica',
    lineHeight: 1.6,
  },
  h1: {
    fontSize: 24,
    fontFamily: 'Helvetica-Bold',
    marginTop: 0,
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: '#eaecef',
  },
  h2: {
    fontSize: 20,
    fontFamily: 'Helvetica-Bold',
    marginTop: 20,
    marginBottom: 10,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#eaecef',
  },
  h3: {
    fontSize: 16,
    fontFamily: 'Helvetica-Bold',
    marginTop: 16,
    marginBottom: 8,
  },
  h4: {
    fontSize: 14,
    fontFamily: 'Helvetica-Bold',
    marginTop: 14,
    marginBottom: 6,
  },
  h5: {
    fontSize: 12,
    fontFamily: 'Helvetica-Bold',
    marginTop: 12,
    marginBottom: 4,
  },
  h6: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    marginTop: 10,
    marginBottom: 4,
    color: '#6a737d',
  },
  paragraph: {
    marginBottom: 12,
  },
  strong: {
    fontFamily: 'Helvetica-Bold',
  },
  em: {
    fontFamily: 'Helvetica-Oblique',
  },
  link: {
    color: '#0366d6',
    textDecoration: 'underline',
  },
  list: {
    marginBottom: 12,
    paddingLeft: 20,
  },
  listItem: {
    marginBottom: 4,
    flexDirection: 'row',
  },
  listBullet: {
    width: 15,
  },
  listContent: {
    flex: 1,
  },
  blockquote: {
    marginBottom: 12,
    paddingLeft: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#dfe2e5',
    color: '#6a737d',
  },
  code: {
    fontFamily: 'Courier',
    fontSize: 10,
    backgroundColor: '#f6f8fa',
    padding: 2,
  },
  codeBlock: {
    fontFamily: 'Courier',
    fontSize: 9,
    backgroundColor: '#f6f8fa',
    padding: 12,
    marginBottom: 12,
    borderRadius: 4,
  },
  hr: {
    borderBottomWidth: 2,
    borderBottomColor: '#e1e4e8',
    marginTop: 20,
    marginBottom: 20,
  },
  table: {
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#dfe2e5',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#dfe2e5',
  },
  tableHeader: {
    backgroundColor: '#f6f8fa',
    fontFamily: 'Helvetica-Bold',
    padding: 8,
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: '#dfe2e5',
  },
  tableCell: {
    padding: 8,
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: '#dfe2e5',
  },
});

// Parse inline text with formatting
function parseInlineText(text: string): React.ReactNode[] {
  const elements: React.ReactNode[] = [];
  let remaining = text;
  let key = 0;

  // Simple regex patterns for inline formatting
  const patterns = [
    { regex: /\*\*(.+?)\*\*/g, style: styles.strong },
    { regex: /\*(.+?)\*/g, style: styles.em },
    { regex: /`(.+?)`/g, style: styles.code },
  ];

  // For simplicity, just handle basic text with bold/italic
  // Remove HTML tags that marked might produce
  remaining = remaining.replace(/<[^>]*>/g, '');
  
  // Handle bold
  const boldParts = remaining.split(/\*\*(.+?)\*\*/g);
  if (boldParts.length > 1) {
    boldParts.forEach((part, i) => {
      if (i % 2 === 1) {
        elements.push(<Text key={key++} style={styles.strong}>{part}</Text>);
      } else if (part) {
        elements.push(<Text key={key++}>{part}</Text>);
      }
    });
    return elements;
  }

  // Handle italic
  const italicParts = remaining.split(/\*(.+?)\*/g);
  if (italicParts.length > 1) {
    italicParts.forEach((part, i) => {
      if (i % 2 === 1) {
        elements.push(<Text key={key++} style={styles.em}>{part}</Text>);
      } else if (part) {
        elements.push(<Text key={key++}>{part}</Text>);
      }
    });
    return elements;
  }

  return [<Text key={0}>{remaining}</Text>];
}

// Convert markdown tokens to React-PDF components
function tokenToPdfElement(token: Tokens.Generic, index: number): React.ReactNode {
  switch (token.type) {
    case 'heading': {
      const headingToken = token as Tokens.Heading;
      const headingStyleMap = {
        1: styles.h1,
        2: styles.h2,
        3: styles.h3,
        4: styles.h4,
        5: styles.h5,
        6: styles.h6,
      };
      const headingStyle = headingStyleMap[headingToken.depth as keyof typeof headingStyleMap] || styles.h1;
      return (
        <Text key={index} style={headingStyle}>
          {headingToken.text}
        </Text>
      );
    }

    case 'paragraph': {
      const paraToken = token as Tokens.Paragraph;
      return (
        <Text key={index} style={styles.paragraph}>
          {parseInlineText(paraToken.text)}
        </Text>
      );
    }

    case 'text': {
      const textToken = token as Tokens.Text;
      return <Text key={index}>{textToken.text}</Text>;
    }

    case 'strong': {
      const strongToken = token as Tokens.Strong;
      return <Text key={index} style={styles.strong}>{strongToken.text}</Text>;
    }

    case 'em': {
      const emToken = token as Tokens.Em;
      return <Text key={index} style={styles.em}>{emToken.text}</Text>;
    }

    case 'codespan': {
      const codeToken = token as Tokens.Codespan;
      return <Text key={index} style={styles.code}>{codeToken.text}</Text>;
    }

    case 'code': {
      const codeBlockToken = token as Tokens.Code;
      return (
        <Text key={index} style={styles.codeBlock}>
          {codeBlockToken.text}
        </Text>
      );
    }

    case 'blockquote': {
      const quoteToken = token as Tokens.Blockquote;
      return (
        <View key={index} style={styles.blockquote}>
          {quoteToken.tokens?.map((t, i) => tokenToPdfElement(t as Tokens.Generic, i))}
        </View>
      );
    }

    case 'list': {
      const listToken = token as Tokens.List;
      return (
        <View key={index} style={styles.list}>
          {listToken.items.map((item, i) => (
            <View key={i} style={styles.listItem}>
              <Text style={styles.listBullet}>
                {listToken.ordered ? `${i + 1}.` : '•'}
              </Text>
              <View style={styles.listContent}>
                {item.tokens?.map((t, j) => tokenToPdfElement(t as Tokens.Generic, j))}
              </View>
            </View>
          ))}
        </View>
      );
    }

    case 'list_item': {
      const listItemToken = token as Tokens.ListItem;
      return (
        <Text key={index}>{listItemToken.text}</Text>
      );
    }

    case 'link': {
      const linkToken = token as Tokens.Link;
      return (
        <Link key={index} src={linkToken.href} style={styles.link}>
          {linkToken.text}
        </Link>
      );
    }

    case 'hr': {
      return <View key={index} style={styles.hr} />;
    }

    case 'table': {
      const tableToken = token as Tokens.Table;
      return (
        <View key={index} style={styles.table}>
          {/* Header row */}
          <View style={styles.tableRow}>
            {tableToken.header.map((cell, i) => (
              <Text key={i} style={styles.tableHeader}>
                {cell.text}
              </Text>
            ))}
          </View>
          {/* Body rows */}
          {tableToken.rows.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.tableRow}>
              {row.map((cell, cellIndex) => (
                <Text key={cellIndex} style={styles.tableCell}>
                  {cell.text}
                </Text>
              ))}
            </View>
          ))}
        </View>
      );
    }

    case 'space': {
      return null;
    }

    default: {
      // Handle any unrecognized token types
      if ('text' in token && typeof token.text === 'string') {
        return <Text key={index}>{token.text}</Text>;
      }
      return null;
    }
  }
}

// PDF Document Component
interface PDFDocumentProps {
  tokens: Tokens.Generic[];
}

const PDFDocument: React.FC<PDFDocumentProps> = ({ tokens }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {tokens.map((token, index) => tokenToPdfElement(token, index))}
    </Page>
  </Document>
);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { markdown } = body;

    if (!markdown || typeof markdown !== 'string') {
      return NextResponse.json(
        { error: 'Markdown content is required' },
        { status: 400 }
      );
    }

    // Tokenize markdown
    const tokens = marked.lexer(markdown);

    // Generate PDF
    const pdfStream = await ReactPDF.renderToStream(
      <PDFDocument tokens={tokens as Tokens.Generic[]} />
    );

    // Convert stream to buffer
    const chunks: Uint8Array[] = [];
    for await (const chunk of pdfStream) {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    }
    const pdfBuffer = Buffer.concat(chunks);

    // Return the PDF
    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="document.pdf"',
        'Content-Length': pdfBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error('PDF generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF', details: (error as Error).message },
      { status: 500 }
    );
  }
}
