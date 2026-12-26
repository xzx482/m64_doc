<script setup lang="ts">
import { useWhitespace } from './useWhitespace'
const { visible, toggle } = useWhitespace()
</script>

<template>
  <button
    type="button"
    class="vp-ws-switch"
    role="switch"
    :aria-checked="visible"
    :aria-label="visible ? '隐藏空白字符标记' : '显示空白字符标记'"
    :title="visible ? '隐藏空白字符标记' : '显示空白字符标记'"
    @click="toggle"
  >
    <span class="check">
      <span class="icon">
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <circle cx="2.3" cy="6" r="1" fill="currentColor" />
          <circle cx="5.1" cy="6" r="1" fill="currentColor" />
          <path
            d="M7.6 6h2.9M9.3 4.7 10.6 6 9.3 7.3"
            fill="none"
            stroke="currentColor"
            stroke-width="1.1"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </span>
  </button>
</template>