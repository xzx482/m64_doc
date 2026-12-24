# 汇编 · 运算后累加

## 29 运算后累加

**特征**：`编程求若干对整数(x、y)的...`

### 简单版

```asm
<头>
.data
fi db '%d %d',0
fo db '%d',0
x dq 0
y dq 0
r dq 0

.code
main proc
sub rsp,28h

mov r,0

lst:
lea rcx,fi
lea rdx,x
lea r8,y
call scanf

cmp rax,2
jne led

mov rax,x
cdq
idiv y
add r,rax
jmp lst

led:

lea rcx,fo
mov rdx,r
call printf

<尾>
```

### 解释

- 每次读一对整数，`scanf` 返回不是 2 就结束。
- `mov rax,x; cdq; idiv y`：商在 `rax`、余数在 `rdx`。本题求商之和，用 `add r,rax`；如果要求余数之和，改成 `add r,rdx`。
- `r` 在循环前清 0；最后输出累加和。
- `x`、`y`、`r` 用 `dq`，`%d` 读写 32 位。
