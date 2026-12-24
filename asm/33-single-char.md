# 汇编 · 单个字符计数

## 33 单个字符计数

**特征**：`输入一个字符和一个不含空格的字符串...`

### 简单版

```asm
<头>
.data
fi db '%c',0
fo1 db "'",0
fo2 db '中有%d个"%c"字符',10,0
n dq 0
s dq 0
d dq 0

.code
main proc
sub rsp,28h

lea rcx,fi
lea rdx,d
call scanf

lea rcx,fi
lea rdx,s
call scanf

lea rcx,fo1
call printf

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

lea rcx,fi
mov rdx,s
call printf

mov rax,s
cmp rax,d
jne lst
inc n

jmp lst

led:

lea rcx,fo1
call printf

lea rcx,fo2
mov rdx,n
mov r8,d
call printf

<尾>
```

### 解释

- 前两个 `scanf` 分别读要查的字符 `d` 和字符串的第一个字符 `s`。
- `fo1` 打印单引号；循环里边读字符串字符边用 `%c` 原样打印，遇到 EOF、0、换行 10 结束。
- 每读一个字符就和 `d` 比，相等就 `inc n`。
- 结束时再打一个单引号，然后用 `fo2` 输出 `中有%d个"%c"字符`，`%c` 传 `d`。本题输出的是双引号。
