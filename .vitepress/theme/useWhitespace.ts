import { onMounted, ref, watch } from 'vue'

const KEY = 'vp-ws-visible'
const visible = ref(true) // SSR 与客户端首帧都为 true，避免水合不一致
let ready = false

function apply(v: boolean) {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('vp-ws-off', !v)
  try { localStorage.setItem(KEY, v ? '1' : '0') } catch {}
}

// 模块级单一 watch：状态变化 → 同步 <html> class + 持久化
if (typeof window !== 'undefined') {
  watch(visible, apply)
}

export function useWhitespace() {
  onMounted(() => {
    if (!ready) {
      ready = true
      try { visible.value = localStorage.getItem(KEY) !== '0' } catch {}
      apply(visible.value)
    }
  })
  const toggle = () => { visible.value = !visible.value }
  return { visible, toggle }
}