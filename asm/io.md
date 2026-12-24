# 汇编 · 简单输入输出

## 22 简单输入输出

**特征**：`键盘输入{}，然后...输出{该/这/两个此/两行此}...`

### 简单版

```asm
<头>
.data
fi db ①,0
fo db ②,0
③

.code
main proc
sub rsp,28h

lea rcx,fi
④
call scanf

lea rcx,fo
⑤
call printf

<尾>
```

| 区分点 | ① 输入格式串 | ② 输出格式串 | ③ 变量定义 | ④ scanf 参数 | ⑤ printf 参数 |
| --- | --- | --- | --- | --- | --- |
| 两个实数 实数短显 | `'%lf %lf'` | `'%g %g'` | `a dq 0`<br>`b dq 0` | `lea rdx,a`<br>`lea r8,b` | `mov rdx,a`<br>`mov r8,b` |
| 两个实数 相反顺序 实数短显 | `'%lf %lf'` | `'%g %g'` | `a dq 0`<br>`b dq 0` | `lea rdx,a`<br>`lea r8,b` | `mov rdx,b`<br>`mov r8,a` |
| 两个实数 相反顺序 实数留1位 | `'%lf %lf'` | `'%.1lf %.1lf'` | `a dq 0`<br>`b dq 0` | `lea rdx,a`<br>`lea r8,b` | `mov rdx,b`<br>`mov r8,a` |
| 两个字母 | `'%c %c'` | `"你输入了字符'%c'和'%c'"` | `a dq 0`<br>`b dq 0` | `lea rdx,a`<br>`lea r8,b` | `mov rdx,a`<br>`mov r8,b` |
| 两个字母 相反顺序 | `'%c %c'` | `'%c %c'` | `a dq 0`<br>`b dq 0` | `lea rdx,a`<br>`lea r8,b` | `mov rdx,b`<br>`mov r8,a` |
| 一个复数的实部和虚部 实部虚部留1位 | `'%lf %lf'` | `'%.1lf%+.1lfi'` | `a dq 0`<br>`b dq 0` | `lea rdx,a`<br>`lea r8,b` | `mov rdx,a`<br>`mov r8,b` |
| 一个复数的实部和虚部 实部虚部整数 | `'%d %d'` | `'%d%+di'` | `a dq 0`<br>`b dq 0` | `lea rdx,a`<br>`lea r8,b` | `mov rdx,a`<br>`mov r8,b` |
| 一个复数的实部和虚部(整数) | `'%d %d'` | `'%d%+di'` | `a dq 0`<br>`b dq 0` | `lea rdx,a`<br>`lea r8,b` | `mov rdx,a`<br>`mov r8,b` |
| 一个实数和一个字母 | `'%lf %c'` | `'%.2lf %c'` | `a dq 0`<br>`b dq 0` | `lea rdx,a`<br>`lea r8,b` | `mov rdx,a`<br>`mov r8,b` |
| 一个整数 输出两行 | `'%d'` | `'%d',10,'%d'` | `a dq 0` | `lea rdx,a` | `mov rdx,a`<br>`mov r8,a` |
| 一个整数和一个字母 | `'%d %c'` | `'%d %c'` | `a dq 0`<br>`b dq 0` | `lea rdx,a`<br>`lea r8,b` | `mov rdx,a`<br>`mov r8,b` |
| 一个字母 | `'%c'` | `'你输入了字符"%c"'` | `a dq 0` | `lea rdx,a` | `mov rdx,a` |
| 一个字母 输出两次 | `'%c'` | `'%c %c'` | `a dq 0` | `lea rdx,a` | `mov rdx,a`<br>`mov r8,a` |

①、② 是 `db` 后面的格式串，引号一起抄；③ 是变量定义，④ 是 scanf 的变量地址，⑤ 是 printf 的变量值。表中已按题目给出 ③④⑤，直接替换对应编号。

### 解释

- 本类最多输入两个数据，加上格式串，scanf/printf 都不超过 4 个参数，所以统一用 `sub rsp,28h`。
- scanf 用 `lea` 传变量地址，printf 用 `mov` 传值。反序输出只交换 printf 的两个 `mov`，scanf 和格式串都不用改。
- `%g` 去掉末尾多余的 0；`%.1lf`、`%.2lf` 固定小数位。复数的虚部用 `%+`，让正数也带 `+`。
- 题干写「输出两个复数」的复数题，示例和答案都只输出一个复数，按表里的格式串写。
- 字符变量也用 `dq`；`%c` 只读写它的低字节。表中单输入的题目只在 ③ 定义一个变量，④⑤ 也相应只有一行。
- 模板里的 `main proc` 以 `<尾>` 里的 `main endp` 结束，末尾不写 `add rsp`。
