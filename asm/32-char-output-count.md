# 汇编 · 多个一类字符输出或计数

## 32 多个一类字符输出或计数

**特征**：`键盘输入一串字符(最多80个字符)...`

### 模板

```asm
<头>
.data
fi db '%c',0
fo db '%d',10,0
ff db '%I64d',0
n dq 0
s dq 0

.code
main proc
sub rsp,28h

lst:
lea rcx,fi
lea rdx,s
call scanf

cmp rax,1
jne led
cmp s,0
jl led
cmp s,10
je led

cmp s,'①'
jl lst
cmp s,'②'
jg lst
③
jmp lst

led:
④

<尾>
```

### 简单版

| 区分点 | ① | ② | ③ | ④ |
| --- | --- | --- | --- | --- |
| 大写字母的个数 | `A` | `Z` | `inc n` | `lea rcx,fo`<br>`mov rdx,n`<br>`call printf` |
| 数字 | `0` | `9` | `lea rcx,fi`<br>`mov rdx,s`<br>`call printf` | 无 |

### 描述版

①、②：范围的上下界字符，直接填进模板的引号里。

③：命中后的处理。计数题 `inc n`，输出题打印该字符。

④：计数题在循环结束后输出 `n`。输出题没有收尾。

### 注

`fi` 既是输入格式，也是输出字符的格式。输出题不用 `fo` 和 `n`，模板里保留它们不影响运行。
