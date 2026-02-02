// CSS Sanitizer - Defense layer for custom CSS
// Blocks dangerous patterns that could lead to XSS or data exfiltration

const BLOCKED_PATTERNS = [
  /url\s*\(/gi,                    // No external resources
  /@import/gi,                     // No external stylesheets
  /expression\s*\(/gi,             // IE JS injection
  /javascript\s*:/gi,              // JS protocol
  /-moz-binding/gi,                // Firefox XBL
  /behavior\s*:/gi,                // IE behavior
  /-o-link/gi,                     // Opera link
  /<!--/g,                         // HTML comments
  /-->/g,                          // HTML comments
  /<\s*script/gi,                  // Script tags
  /<\s*style/gi,                   // Style tags
  /<\s*link/gi,                    // Link tags
  /@charset/gi,                    // Charset declarations
  /@namespace/gi,                  // Namespace declarations
  /\\[0-9a-f]/gi,                  // Unicode escape sequences (potential bypass)
];

// Allowed CSS properties (whitelist approach for extra safety)
const ALLOWED_PROPERTIES = new Set([
  // Layout
  'display', 'position', 'top', 'right', 'bottom', 'left', 'z-index',
  'float', 'clear', 'overflow', 'overflow-x', 'overflow-y',
  'flex', 'flex-direction', 'flex-wrap', 'flex-flow', 'flex-grow', 'flex-shrink', 'flex-basis',
  'justify-content', 'align-items', 'align-content', 'align-self', 'order', 'gap', 'row-gap', 'column-gap',
  'grid', 'grid-template', 'grid-template-columns', 'grid-template-rows', 'grid-template-areas',
  'grid-area', 'grid-column', 'grid-row', 'grid-gap', 'grid-auto-flow', 'grid-auto-columns', 'grid-auto-rows',

  // Box model
  'width', 'height', 'min-width', 'max-width', 'min-height', 'max-height',
  'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
  'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'border', 'border-width', 'border-style', 'border-color',
  'border-top', 'border-right', 'border-bottom', 'border-left',
  'border-radius', 'border-top-left-radius', 'border-top-right-radius',
  'border-bottom-left-radius', 'border-bottom-right-radius',
  'box-sizing', 'box-shadow',

  // Typography
  'font', 'font-family', 'font-size', 'font-weight', 'font-style', 'font-variant',
  'line-height', 'letter-spacing', 'word-spacing', 'text-align', 'text-decoration',
  'text-transform', 'text-indent', 'text-shadow', 'white-space', 'word-break', 'word-wrap',
  'overflow-wrap', 'hyphens', 'text-overflow',

  // Colors & backgrounds
  'color', 'background', 'background-color', 'background-image', 'background-position',
  'background-size', 'background-repeat', 'background-attachment', 'background-clip',
  'opacity', 'visibility',

  // Transforms & animations
  'transform', 'transform-origin', 'transform-style', 'perspective', 'perspective-origin',
  'transition', 'transition-property', 'transition-duration', 'transition-timing-function', 'transition-delay',
  'animation', 'animation-name', 'animation-duration', 'animation-timing-function',
  'animation-delay', 'animation-iteration-count', 'animation-direction', 'animation-fill-mode',
  'animation-play-state',

  // Filters & effects
  'filter', 'backdrop-filter', 'mix-blend-mode', 'isolation',

  // Lists
  'list-style', 'list-style-type', 'list-style-position',

  // Tables
  'table-layout', 'border-collapse', 'border-spacing', 'caption-side', 'empty-cells',

  // Misc
  'cursor', 'pointer-events', 'user-select', 'resize', 'outline', 'outline-width',
  'outline-style', 'outline-color', 'outline-offset', 'clip', 'clip-path',
  'object-fit', 'object-position', 'aspect-ratio', 'content',
  'counter-increment', 'counter-reset', 'quotes',
  'scroll-behavior', 'scroll-margin', 'scroll-padding', 'scroll-snap-type', 'scroll-snap-align',
  'will-change', 'contain',

  // Variables
  '--*', // Allow CSS custom properties
]);

function isPropertyAllowed(property: string): boolean {
  const normalizedProperty = property.toLowerCase().trim();

  // Allow CSS custom properties (--my-var)
  if (normalizedProperty.startsWith('--')) {
    return true;
  }

  return ALLOWED_PROPERTIES.has(normalizedProperty);
}

export interface SanitizeResult {
  css: string;
  blocked: string[];
  warnings: string[];
}

export function sanitizeCSS(css: string): SanitizeResult {
  const blocked: string[] = [];
  const warnings: string[] = [];
  let sanitized = css;

  // Check for blocked patterns
  for (const pattern of BLOCKED_PATTERNS) {
    const matches = sanitized.match(pattern);
    if (matches) {
      blocked.push(...matches);
      sanitized = sanitized.replace(pattern, '/* BLOCKED */');
    }
  }

  // Parse and filter properties (basic parsing)
  const declarations = sanitized.match(/([a-z-]+)\s*:\s*[^;{}]+/gi) || [];

  for (const declaration of declarations) {
    const colonIndex = declaration.indexOf(':');
    if (colonIndex === -1) continue;

    const property = declaration.substring(0, colonIndex).trim();

    if (!isPropertyAllowed(property)) {
      warnings.push(`Property "${property}" is not allowed`);
      sanitized = sanitized.replace(declaration, `/* BLOCKED: ${property} */`);
    }
  }

  // Remove any remaining potentially dangerous content
  sanitized = sanitized
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove all comments first
    .replace(/\s+/g, ' ')              // Normalize whitespace
    .trim();

  return {
    css: sanitized,
    blocked,
    warnings,
  };
}

// Validate that CSS doesn't break out of its container
export function validateCSSScope(css: string): boolean {
  // Check for attempts to escape scoping
  const dangerousSelectors = [
    /html\s*{/gi,
    /body\s*{/gi,
    /:root\s*{/gi,
    /\*\s*{/gi,          // Universal selector at root
  ];

  for (const pattern of dangerousSelectors) {
    if (pattern.test(css)) {
      return false;
    }
  }

  return true;
}

// Scope CSS to a specific container
export function scopeCSS(css: string, scopeSelector: string): string {
  // Simple scoping: prepend scope selector to each rule
  // This is a basic implementation - for production, consider using a proper CSS parser

  return css.replace(
    /([^{}]+)\{/g,
    (match, selectors: string) => {
      const scopedSelectors = selectors
        .split(',')
        .map((s: string) => {
          const trimmed = s.trim();
          if (trimmed.startsWith('@')) {
            return trimmed; // Don't scope at-rules
          }
          return `${scopeSelector} ${trimmed}`;
        })
        .join(', ');

      return `${scopedSelectors} {`;
    }
  );
}
