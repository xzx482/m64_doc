# 汇编 · 递归-连乘

## 44 递归-连乘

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
mov r8,1
l:
cmp r8,rcx
ja done
imul rax,r8
add r8,2
jmp l
done:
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
