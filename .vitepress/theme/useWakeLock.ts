import { onMounted, ref, watch } from 'vue'

const KEY = 'vp-wl-enabled'

interface WakeLockSentinelLike {
  released: boolean
  release(): Promise<void>
  addEventListener(type: 'release', listener: () => void): void
}

// 模块级单例：桌面导航栏与移动端菜单里的开关共享同一份状态
const enabled = ref(true) // 文档页默认阻止休眠；SSR 与客户端首帧一致
const active = ref(false) // 当前是否真的持有屏幕常亮锁
const supported = ref(true) // 挂载后按浏览器能力修正

let ready = false
let sentinel: WakeLockSentinelLike | null = null
let pending = false
let retryBound = false

function isSupported(): boolean {
  if (typeof navigator === 'undefined') return false
  const wakeLock = (navigator as Navigator & { wakeLock?: { request?: unknown } }).wakeLock
  return typeof wakeLock?.request === 'function'
}

function bindRetryOnGesture() {
  if (retryBound || typeof window === 'undefined') return
  retryBound = true
  // 首次请求可能因缺少用户手势被拒，任意一次交互后重试
  window.addEventListener('pointerdown', retry, { passive: true })
  window.addEventListener('keydown', retry, { passive: true })
}

function unbindRetryOnGesture() {
  if (!retryBound || typeof window === 'undefined') return
  retryBound = false
  window.removeEventListener('pointerdown', retry)
  window.removeEventListener('keydown', retry)
}

function retry() {
  void acquire()
}

async function acquire() {
  if (!enabled.value || !isSupported() || pending) return
  if (typeof document === 'undefined' || document.visibilityState !== 'visible') return
  if (sentinel && !sentinel.released) {
    active.value = true
    unbindRetryOnGesture()
    return
  }

  pending = true
  try {
    const wakeLock = (navigator as Navigator & {
      wakeLock: { request(type: 'screen'): Promise<WakeLockSentinelLike> }
    }).wakeLock
    const lock = await wakeLock.request('screen')
    // 等待期间用户可能已关闭开关
    if (!enabled.value) {
      void lock.release()
      return
    }
    sentinel = lock
    active.value = true
    unbindRetryOnGesture()
    // 浏览器在页面隐藏时会自动释放；系统也可能主动收回（如省电模式）
    lock.addEventListener('release', () => {
      if (sentinel === lock) {
        sentinel = null
        active.value = false
      }
      if (enabled.value && document.visibilityState === 'visible') {
        bindRetryOnGesture()
      }
    })
  } catch {
    active.value = false
    if (enabled.value) bindRetryOnGesture()
  } finally {
    pending = false
  }
}

async function release() {
  const lock = sentinel
  sentinel = null
  active.value = false
  if (lock && !lock.released) {
    try { await lock.release() } catch {}
  }
}

// 状态变化 → 持久化 + 申请/释放
if (typeof window !== 'undefined') {
  watch(enabled, (v) => {
    try { localStorage.setItem(KEY, v ? '1' : '0') } catch {}
    if (v) {
      void acquire()
    } else {
      unbindRetryOnGesture()
      void release()
    }
  })
}

function onVisibilityChange() {
  if (document.visibilityState === 'visible') void acquire()
}

export function useWakeLock() {
  onMounted(() => {
    supported.value = isSupported()
    if (!ready) {
      ready = true
      try {
        const stored = localStorage.getItem(KEY)
        if (stored !== null) enabled.value = stored !== '0'
      } catch {}
      if (supported.value) {
        document.addEventListener('visibilitychange', onVisibilityChange)
        void acquire()
      }
    } else if (supported.value) {
      void acquire()
    }
  })

  const toggle = () => {
    if (!supported.value) return
    enabled.value = !enabled.value
  }

  return { enabled, active, supported, toggle }
}
