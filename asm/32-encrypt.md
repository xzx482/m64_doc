# 汇编 · 简易后移加密

## 32 简易后移加密

**特征**：`编程实现一简易加密算法...`

### 简单版

```asm
<头>
.data
f db '%c',0
n dq 0
s dq 0

.code
main proc
sub rsp,28h

lst:
lea rcx,f
lea rdx,s
call scanf

cmp rax,1
jne led
cmp s,0
jl led
cmp s,10
je led

mov rax,s
sub rax,'a'
add rax,3
cmp rax,26
jl ied
sub rax,26

ied:
add rax,'a'
mov s,rax
lea rcx,f
mov rdx,s
call printf

jmp lst

led:

<尾>
```

### 解释

- 逐字符读 `%c`；`scanf` 返回不是 1、读到 0、读到换行 10 都结束。
- 只处理小写字母：先 `sub rax,'a'` 得到 0~25 的偏移，`add rax,3` 后移 3 位；`>=26` 就 `sub rax,26` 绕回；最后 `add rax,'a'` 变回字符。
- 后移位数按题目改，如后移 4 就把 `add rax,3` 改成 4。
- 字符逐个输出，末尾不换行。
