/**
 * VitePress 空白字符可视化
 * - 围栏代码块：Shiki transformer，构建期修改 hast AST
 * - 行内代码 / 缩进代码块：覆盖 markdown-it 渲染规则
 * 原则：DOM 中保留真实空白字符（复制永远干净），符号由 CSS 装饰层绘制。
 */
import type { ShikiTransformer } from 'shiki'
import type MarkdownIt from 'markdown-it'

type HastText = { type: 'text'; value: string }
type HastElement = {
  type: 'element'
  tagName: string
  properties?: Record<string, unknown>
  children: HastNode[]
}
type HastNode = HastText | HastElement

/** 需要可视化的字符 → class，可按需扩展 */
const WS_CLASS: Record<string, string> = {
  ' ': 'vp-ws-space',
  '\t': 'vp-ws-tab',
  '\u00A0': 'vp-ws-nbsp',
  '\u3000': 'vp-ws-fw',
}
const WS_RE = /[ \t\u00A0\u3000]/

function isWrapped(node: HastNode): boolean {
  if (node.type !== 'element') return false
  const cls = node.properties?.className
  return Array.isArray(cls) && cls.some((c) => String(c).startsWith('vp-ws-'))
}

function splitText(value: string): HastNode[] {
  const out: HastNode[] = []
  let buf = ''
  const flush = () => {
    if (buf) { out.push({ type: 'text', value: buf }); buf = '' }
  }
  for (const ch of value) {
    const cls = WS_CLASS[ch]
    if (cls) {
      flush()
      out.push({
        type: 'element',
        tagName: 'span',
        properties: { className: [cls] },
        children: [{ type: 'text', value: ch }],
      })
    } else {
      buf += ch
    }
  }
  flush()
  return out
}

function processElement(el: HastElement): void {
  if (!el.children?.length || isWrapped(el)) return
  const next: HastNode[] = []
  let changed = false
  for (const child of el.children) {
    if (child.type === 'text' && WS_RE.test(child.value)) {
      next.push(...splitText(child.value))
      changed = true
    } else {
      if (child.type === 'element') processElement(child)
      next.push(child)
    }
  }
  if (changed) el.children = next
}

export function whitespaceTransformer(): ShikiTransformer {
  return {
    name: 'vitepress:whitespace',
    enforce: 'post',
    // 用 code 钩子：它在所有 line 钩子之后触发，
    // 确保 VitePress 的 [!code …] 记号 transformer 先完成注释匹配/删除，再拆空白。
    // （span 钩子先于 line 触发，会拆碎注释 token 导致记号失效）
    code(node) {
      processElement(node as unknown as HastElement)
    },
  }
}

export function whitespaceMarkdown(md: MarkdownIt): void {
  const { escapeHtml } = md.utils

  const render = (raw: string): string => {
    let html = ''
    let buf = ''
    const flush = () => {
      if (buf) { html += escapeHtml(buf); buf = '' }
    }
    for (const ch of raw) {
      const cls = WS_CLASS[ch]
      if (cls) {
        flush()
        html += `<span class="${cls}">${escapeHtml(ch)}</span>`
      } else {
        buf += ch
      }
    }
    flush()
    return html
  }

  // 行内反引号
  md.renderer.rules.code_inline = (tokens, idx, _options, _env, self) => {
    const token = tokens[idx]
    token.attrSet('v-pre', '') // 防止 Vue 编译代码里的 {{ }}
    return `<code${self.renderAttrs(token)}>${render(token.content)}</code>`
  }

  // 4 空格缩进代码块：按行包 .line，让行尾 ↵ 的 CSS 同样生效
  md.renderer.rules.code_block = (tokens, idx, _options, _env, self) => {
    const token = tokens[idx]
    token.attrSet('v-pre', '')
    const body = token.content
      .replace(/\n$/, '')
      .split('\n')
      .map((line) => `<span class="line">${render(line)}</span>`)
      .join('\n')
    return `<pre${self.renderAttrs(token)}><code>${body}</code></pre>\n`
  }
}