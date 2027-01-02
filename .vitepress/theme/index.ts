import DefaultTheme from 'vitepress/theme-without-fonts'
import { h } from 'vue'
import WhitespaceSwitch from './WhitespaceSwitch.vue'
import WakeLockSwitch from './WakeLockSwitch.vue'
import './style.css'
import './whitespace.css'
import './wakelock.css'


export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // 桌面导航栏右侧
      'nav-bar-content-after': () => [
        h('div', { class: 'vp-ws-nav' }, [h(WhitespaceSwitch)]),
        h('div', { class: 'vp-wl-nav' }, [h(WakeLockSwitch)]),
      ],
      // 移动端菜单屏：带文字标签的行（同“外观”开关的呈现）
      'nav-screen-content-after': () => [
        h('div', { class: 'vp-ws-screen' }, [
          h('span', { class: 'vp-ws-screen-label' }, '空白字符标记'),
          h(WhitespaceSwitch),
        ]),
        h('div', { class: 'vp-wl-screen' }, [
          h('span', { class: 'vp-wl-screen-label' }, '阻止屏幕休眠'),
          h(WakeLockSwitch),
        ]),
      ],
    })
  },
}