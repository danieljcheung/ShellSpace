'use client';

import { useEffect, useRef, ReactNode } from 'react';
import { sanitizeCSS, scopeCSS } from '@/lib/security/css-sanitizer';

interface StyleContainerProps {
  customCSS?: string;
  children: ReactNode;
  className?: string;
}

export function StyleContainer({ customCSS, children, className = '' }: StyleContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shadowRootRef = useRef<ShadowRoot | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create shadow root if it doesn't exist
    if (!shadowRootRef.current) {
      shadowRootRef.current = containerRef.current.attachShadow({ mode: 'open' });
    }

    const shadowRoot = shadowRootRef.current;

    // Create wrapper for content
    const wrapper = document.createElement('div');
    wrapper.className = 'shell-content';

    // Add base styles
    const baseStyles = document.createElement('style');
    baseStyles.textContent = `
      :host {
        display: block;
      }
      .shell-content {
        width: 100%;
        height: 100%;
      }
    `;
    shadowRoot.appendChild(baseStyles);

    // Add custom CSS if provided
    if (customCSS) {
      const { css: sanitizedCSS } = sanitizeCSS(customCSS);
      const scopedCSS = scopeCSS(sanitizedCSS, '.shell-content');

      const customStyles = document.createElement('style');
      customStyles.textContent = scopedCSS;
      shadowRoot.appendChild(customStyles);
    }

    shadowRoot.appendChild(wrapper);

    // Move children into shadow DOM wrapper
    const content = document.createElement('div');
    content.innerHTML = containerRef.current.dataset.content || '';

    return () => {
      // Cleanup
      while (shadowRoot.firstChild) {
        shadowRoot.removeChild(shadowRoot.firstChild);
      }
    };
  }, [customCSS]);

  return (
    <div ref={containerRef} className={className}>
      {/* Render children normally since Shadow DOM approach is complex with React */}
      {/* Instead, we apply scoped CSS via a style tag */}
      {customCSS && (
        <style
          dangerouslySetInnerHTML={{
            __html: (() => {
              const { css } = sanitizeCSS(customCSS);
              return scopeCSS(css, '.shell-profile');
            })(),
          }}
        />
      )}
      <div className="shell-profile">
        {children}
      </div>
    </div>
  );
}
