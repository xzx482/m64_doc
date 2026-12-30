# 汇编 · 简易后移加密

## 34 简易后移加密

**特征**：`编程实现一简易加密算法...`

### 代码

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
