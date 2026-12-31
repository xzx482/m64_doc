# 汇编 · 阶乘

## 31 阶乘

**特征**：`键盘输入一正整数n...`

### 代码

```asm
<头>
.data
f db '%d',0
ff db '%I64d',0
n dq 0

.code
main proc
sub rsp,28h

lea rcx,f
lea rdx,n
call scanf

mov rcx,n
mov rax,1

lst:
imul rax,rcx
dec rcx
jnz lst

lea rcx,f
mov rdx,rax
call printf

<尾>
```
