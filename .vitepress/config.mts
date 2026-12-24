import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "汇编资料",
  description: "解题方法与模板",
  themeConfig: {
    nav: [
      { text: '概述', link: '/guide' },
      { text: '特征目录', link: '/features' },
      { text: '大纲', link: '/outline' },
      { text: '选择题', link: '/choice/knowledge' },
      { text: '填空题', link: '/fill/check' },
      { text: '汇编', link: '/asm/common' },
      { text: 'C/C++', link: '/c/char' },
    ],
    sidebar: [
      {
        text: '开始',
        items: [
          { text: '概述', link: '/guide' },
          { text: '特征目录', link: '/features' },
          { text: '大纲', link: '/outline' },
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
          { text: '22 简单输入输出', link: '/asm/io' },
          { text: '23 整数运算', link: '/asm/23-integer' },
          { text: '24 实数运算', link: '/asm/24-real' },
          { text: '25 根号三角除', link: '/asm/25-sqrt' },
          { text: '26 分段函数', link: '/asm/26-piecewise' },
          { text: '27 几何图形计算', link: '/asm/27-geometry' },
          { text: '28 一类字符计数', link: '/asm/28-char-count' },
          { text: '29 运算后累加', link: '/asm/29-accumulate' },
          { text: '30 一类字符输出或计数', link: '/asm/30-char-output-count' },
          { text: '31 条件求和', link: '/asm/31-conditional-sum' },
          { text: '32 简易后移加密', link: '/asm/32-encrypt' },
          { text: '33 单个字符计数', link: '/asm/33-single-char' },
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
          { text: '表 格式字符', link: '/appendix/format' },
          { text: '表 数据类型', link: '/appendix/types' },
          { text: '判题技巧', link: '/appendix/judge' },
        ]
      },
    ],
    outline: { level: [2, 3] },
    search: { provider: 'local' },
  }
})
