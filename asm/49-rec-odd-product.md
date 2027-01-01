# 汇编 · 递归-连乘

## 49 递归-连乘

**特征**：`编一函数fun(int n)...奇数乘积...`

### 代码

```asm
<头>
.data
fmt byte '%I64d',0
n dq 0

.code
fun proc
mov rax,1
l:
imul rax,rcx
sub rcx,2
jg l
ret
fun endp

main proc
sub rsp,28h
lea rcx,fmt
lea rdx,n
call scanf

mov rax,n
lea rax,[rax*2-1]
mov rcx,rax
call fun

lea rcx,fmt
mov rdx,rax
call printf

<尾>
```
