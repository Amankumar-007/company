import sanitizeHtml from 'sanitize-html'

/**
 * Cleans blog HTML before it's put on the public page. The editor only produces
 * the tags below; anything else (scripts, event handlers, iframes) can only come
 * from someone writing to the database directly.
 */
export function sanitizeBlogHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', 'h1', 'h2', 'mark', 'u', 's', 'del'],
    allowedAttributes: {
      '*': ['class', 'id', 'style'],
      a: ['href', 'target', 'rel', 'title'],
      img: ['src', 'alt', 'title', 'width', 'height', 'loading'],
      ol: ['start', 'type'],
      th: ['colspan', 'rowspan'],
      td: ['colspan', 'rowspan'],
    },
    allowedStyles: {
      '*': {
        'text-align': [/^(left|right|center|justify)$/],
        color: [/^#[0-9a-f]{3,8}$/i, /^rgba?\([\d\s,.%]+\)$/i, /^[a-z]+$/i],
        'background-color': [/^#[0-9a-f]{3,8}$/i, /^rgba?\([\d\s,.%]+\)$/i, /^[a-z]+$/i],
      },
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    // The page's title is its only <h1>
    transformTags: { h1: 'h2' },
  })
}
