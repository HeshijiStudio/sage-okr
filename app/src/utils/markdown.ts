// =============================================================
// Markdown 渲染
// =============================================================

import { marked } from 'marked'
import hljs from 'highlight.js/lib/common'
import DOMPurify from 'dompurify'

marked.setOptions({
  gfm: true,
  breaks: true,
})

// 代码块高亮
marked.use({
  walkTokens: (token) => {
    if (token.type === 'code') {
      const lang = token.lang || ''
      try {
        if (lang && hljs.getLanguage(lang)) {
          const html = hljs.highlight(token.text, { language: lang }).value
          token.escaped = true
          token.text = `<pre class="hljs"><code class="language-${lang}">${html}</code></pre>`
        } else {
          const html = hljs.highlightAuto(token.text).value
          token.escaped = true
          token.text = `<pre class="hljs"><code>${html}</code></pre>`
        }
      } catch (e) {
        /* ignore */
      }
    }
  },
})

export function renderMarkdown(md: string): string {
  if (!md) return ''
  const raw = marked.parse(md, { async: false }) as string
  return DOMPurify.sanitize(raw, {
    ADD_ATTR: ['target', 'rel'],
  })
}
