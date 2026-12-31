import { defineConfig, MarkdownLocaleOptions } from 'vitepress'
import { whitespaceMarkdown, whitespaceTransformer } from './plugins/whitespace.ts'



export const zhMarkdown: MarkdownLocaleOptions = {
  container: {
    tipLabel: '提示',
    infoLabel: '信息',
    warningLabel: '警告',
    dangerLabel: '危险',
    detailsLabel: '详细信息',
    noteLabel: '注意',
    importantLabel: '重要',
    cautionLabel: '小心'
  },
  codeCopyButton: {
    tooltipText: '复制代码',
    copiedText: '已复制'
  }
}

export default defineConfig({
  title: "汇编资料",
  description: "解题方法与模板",
  themeConfig: {
    nav: [
      { text: '概述', link: '/guide' },
      { text: '特征目录', link: '/features' },
      { text: '大纲', link: '/outline' },
      { text: '邪修', link: '/cheat' },
    ],
    sidebar: [
      {
        text: '开始',
        items: [
          { text: '概述', link: '/guide' },
          { text: '特征目录', link: '/features' },
          { text: '大纲', link: '/outline' },
          { text: '邪修', link: '/cheat' },
        ]
      },
      {
        text: '一、选择题',
        items: [
          { text: '知识点类', link: '/choice/knowledge' },
          { text: '计算类', link: '/choice/calc' },
        ]
      },
      {
        text: '二、填空题',
        items: [
          { text: '校验与编码', link: '/fill/check' },
          { text: '浮点数与机器数', link: '/fill/number' },
          { text: '机器码与引脚', link: '/fill/machine' },
          { text: '逆向工程', link: '/fill/reverse' },
        ]
      },
      {
        text: '三、汇编编程题',
        items: [
          { text: '常见片段', link: '/asm/common' },
          { text: '22 简单输入输出', link: '/asm/22-io' },
          { text: '23 整数运算', link: '/asm/23-integer' },
          { text: '24 实数运算', link: '/asm/24-real' },
          { text: '25 根号三角除', link: '/asm/25-sqrt' },
          { text: '26 幂运算', link: '/asm/26-power' },
          { text: '27 分段函数', link: '/asm/27-piecewise' },
          { text: '28 几何图形计算', link: '/asm/28-geometry' },
          { text: '29 一类字符计数', link: '/asm/29-char-count' },
          { text: '30 运算后累加', link: '/asm/30-accumulate' },
          { text: '31 阶乘', link: '/asm/31-factorial' },
          { text: '32 多个一类字符输出或计数', link: '/asm/32-char-output-count' },
          { text: '33 条件求和', link: '/asm/33-conditional-sum' },
          { text: '34 简易后移加密', link: '/asm/34-encrypt' },
          { text: '35 单个字符计数', link: '/asm/35-single-char' },
          { text: '36 内嵌汇编-整数运算', link: '/asm/36-inline-int' },
          { text: '37 内嵌汇编-数组填充', link: '/asm/37-inline-array-fill' },
          { text: '38 内嵌汇编-字符串连接', link: '/asm/38-inline-concat' },
          { text: '39 内嵌汇编-字符串复制或移位', link: '/asm/39-inline-copy' },
          { text: '40 子程序-区间条件求和', link: '/asm/40-sub-range-sum' },
          { text: '41 子程序-字符串拷贝或连接', link: '/asm/41-sub-string' },
          { text: '42 子程序-数组求和或平均', link: '/asm/42-sub-array-avg' },
          { text: '43 子程序-判断水仙花数', link: '/asm/43-sub-narcissus' },
          { text: '44 递归-数位输出', link: '/asm/44-rec-digits' },
          { text: '45 递归-数位和统计', link: '/asm/45-rec-digit-sum' },
          { text: '46 递归-二叉树遍历', link: '/asm/46-rec-tree' },
          { text: '47 递归-Hanoi塔', link: '/asm/47-rec-hanoi' },
          { text: '48 递归-进制转换', link: '/asm/48-rec-base' },
          { text: '49 递归-连乘', link: '/asm/49-rec-odd-product' },
          { text: '50 递归-最大公约数', link: '/asm/50-rec-gcd' },
          { text: '51 递归-字符串', link: '/asm/51-rec-string' },
        ]
      },
      {
        text: '四、C/C++ 编程题',
        items: [
          { text: '字符表示', link: '/c/char' },
        ]
      },
      {
        text: '附录',
        items: [
          { text: '汇编基础', link: '/appendix/asm' },
          { text: '指令说明', link: '/appendix/instructions' },
          { text: '表 格式字符', link: '/appendix/format' },
          { text: '表 数据类型', link: '/appendix/types' },
          { text: '判题技巧', link: '/appendix/judge' },
        ]
      },
    ],
    
    socialLinks: [
      { icon: 'github', link: 'https://github.com/xzx482/m64_doc' }
    ],
  
    editLink: {
      pattern: 'https://github.com/xzx482/m64_doc/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页面'
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    outline: {
      label: '页面导航',
      level: [2, 3],
    },

    lastUpdated: {
      text: '最后更新于'
    },

    notFound: {
      title: '页面未找到',
      quote:
        '但如果你不改变方向，并且继续寻找，你可能最终会到达你所前往的地方。',
      linkLabel: '前往首页',
      linkText: '带我回首页'
    },

    langMenuLabel: '多语言',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    skipToContentLabel: '跳转到内容',

    search: { provider: 'local' },
  },
  locales: {
    root: { label: '简体中文', lang: 'zh-Hans', dir: 'ltr', markdown: zhMarkdown },
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/f.svg' }],
    // 首帧前应用偏好，避免标记先显示后隐藏的闪烁（同深色模式做法）
    [
      'script',
      { id: 'check-ws' },
      `;(() => { try { if (localStorage.getItem('vp-ws-visible') === '0') document.documentElement.classList.add('vp-ws-off') } catch {} })()`,
    ],
  ],
  vue: {
    template: {
      compilerOptions: {
        // 让 Vue 把 <code> 视同 <pre> 保留内部空白，
        // 否则行内代码里「仅含一个空格/Tab 的文本节点」会被 condense 删除
        isPreTag: (tag: string) => tag === 'pre' || tag === 'code',
      },
    },
  },
  markdown: {
    lineNumbers: true,
    codeTransformers: [whitespaceTransformer()],
    config(md) {
      whitespaceMarkdown(md)
    }
  },
})
