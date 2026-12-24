# 汇编 · 一类字符计数

## 28 一类字符计数

**特征**：`编程求若干字符串...`

### 简单版

```asm
<头>
.data
fi db '%c',0
fo db '%d',10,0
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

cmp s,' '
jne iel
lea rcx,fo
mov rdx,n
call printf

mov n,0
jmp lst

iel:
cmp s,'a'
jl lst
cmp s,'z'
jg lst
inc n

jmp lst

led:

lea rcx,fo
mov rdx,n
call printf

<尾>
```

### 解释

- 逐字符读 `%c`；`scanf` 返回不是 1、读到 0、读到换行 10，三个条件都结束。
- 空格是字符串之间的分隔：遇到空格先输出当前串的计数，再把 `n` 清零。
- 只统计 `'a'..'z'` 的字符；其余字符直接跳过。
- 最后 `led` 处输出最后一个字符串的计数。
