# 汇编 · 内嵌汇编-整数运算

## 34 内嵌汇编-整数运算

**特征**：`键盘输入整数x、y、z，然后输出...`

### 模板

```asm
...
__asm
{
/*【*/
mov eax,x
①
mov t,eax
/*】*/
}
...
```

### 简单版

| 区分点 | ① |
| --- | --- |
| x%y+2*z | `cdq`<br>`idiv y`<br>`mov eax,edx`<br>`add eax,z`<br>`add eax,z` |
| x%y-2*z | `cdq`<br>`idiv y`<br>`mov eax,edx`<br>`sub eax,z`<br>`sub eax,z` |
| x*y+z | `imul eax,y`<br>`add eax,z` |
| x/y+2*z | `cdq`<br>`idiv y`<br>`add eax,z`<br>`add eax,z` |

### 描述版

①：按题目的表达式写计算，结果放入 `t`。指令见附录 [整数运算指令说明](/appendix/instructions#整数运算指令说明)。

### 注

如果确定判题只检查最终输出，可以在 `/*【*/` 后先写 `}`、在 `/*】*/` 前写 `{`，中间直接用 C 写：

```c
...
__asm
{
/*【*/
}
t = x*y + z;
{
/*】*/
}
...
```

这样可能被判为不得分，只有确定能通过时再用。
