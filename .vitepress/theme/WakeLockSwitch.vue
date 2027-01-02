<script setup lang="ts">
import { computed } from 'vue'
import { useWakeLock } from './useWakeLock'

const { enabled, active, supported, toggle } = useWakeLock()

const label = computed(() => {
  if (!supported.value) return '当前浏览器不支持唤醒锁'
  if (!enabled.value) return '点击启用唤醒锁'
  return active.value ? '点击禁用唤醒锁' : '正在锁定唤醒…'
})
</script>

<template>
  <button
    type="button"
    class="vp-wl-switch"
    role="switch"
    :aria-checked="enabled"
    :aria-label="label"
    :title="label"
    :disabled="!supported"
    @click="toggle"
  >
    <span class="check">
      <span class="icon">
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
          <path
            d="M2.6 6.2h7.2v3.3a2.5 2.5 0 0 1-2.5 2.5H5.1a2.5 2.5 0 0 1-2.5-2.5V6.2Z"
            fill="none"
            stroke="currentColor"
            stroke-width="1.2"
            stroke-linejoin="round"
          />
          <path
            d="M9.8 7.1h1.1a1.55 1.55 0 0 1 0 3.1H9.8"
            fill="none"
            stroke="currentColor"
            stroke-width="1.2"
            stroke-linecap="round"
          />
          <path
            d="M4.4 4.3c0-.75.75-.75.75-1.5M6.8 4.3c0-.75.75-.75.75-1.5"
            fill="none"
            stroke="currentColor"
            stroke-width="1.1"
            stroke-linecap="round"
          />
        </svg>
      </span>
    </span>
  </button>
</template>
