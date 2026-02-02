import { marked } from 'marked';
import DOMPurify from 'isomorphic-dompurify';

// Configure marked for safe rendering
marked.setOptions({
  gfm: true,
  breaks: true,
});

// DOMPurify configuration for safe HTML
const DOMPURIFY_CONFIG = {
  ALLOWED_TAGS: [
    'p', 'br', 'strong', 'em', 'b', 'i', 'u', 's', 'strike',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'ul', 'ol', 'li',
    'blockquote', 'code', 'pre',
    'a', 'span',
    'hr',
  ],
  ALLOWED_ATTR: [
    'href', 'title', 'target', 'rel',
    'class',
  ],
  ALLOW_DATA_ATTR: false,
  FORBID_TAGS: ['style', 'script', 'iframe', 'form', 'input', 'textarea', 'button', 'select', 'option'],
  FORBID_ATTR: ['style', 'onerror', 'onclick', 'onload', 'onmouseover'],
};

export function sanitizeMarkdown(markdown: string): string {
  if (!markdown) return '';

  // First pass: convert markdown to HTML
  const html = marked.parse(markdown, { async: false }) as string;

  // Second pass: sanitize HTML
  const cleanHtml = DOMPurify.sanitize(html, DOMPURIFY_CONFIG);

  // Post-process links to add security attributes
  return cleanHtml.replace(
    /<a\s+href=/g,
    '<a target="_blank" rel="noopener noreferrer" href='
  );
}

export function sanitizePlainText(text: string): string {
  if (!text) return '';

  return DOMPurify.sanitize(text, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  });
}
