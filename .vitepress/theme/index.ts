import DefaultTheme from 'vitepress/theme-without-fonts'
import { h } from 'vue'
import WhitespaceSwitch from './WhitespaceSwitch.vue'
import './style.css'
import './whitespace.css'


export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // 桌面导航栏右侧
      'nav-bar-content-after': () =>
        h('div', { class: 'vp-ws-nav' }, [h(WhitespaceSwitch)]),
      // 移动端菜单屏：带文字标签的一行（同“外观”开关的呈现）
      'nav-screen-content-after': () =>
        h('div', { class: 'vp-ws-screen' }, [
          h('span', { class: 'vp-ws-screen-label' }, '空白字符标记'),
          h(WhitespaceSwitch),
        ]),
    })
  },
}