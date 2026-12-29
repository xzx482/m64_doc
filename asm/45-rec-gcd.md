# 汇编 · 递归-最大公约数

## 45 递归-最大公约数

**特征**：`编一函数gcd(m,n)...`

### 代码

```asm
<头>
.data
fmt byte '%I64d %I64d',0
fmt2 byte '%I64d',0
n dq 0
m dq 0

.code
gcd proc
mov r8,rcx
mov r9,rdx
l:
cmp r9,0
je done
mov rax,r8
mov rdx,0
div r9
mov r8,r9
mov r9,rdx
jmp l
done:
mov rax,r8
ret
gcd endp

main proc
sub rsp,28h
lea rcx,fmt
lea rdx,m
lea r8,n
call scanf

mov rcx,m
mov rdx,n
call gcd

lea rcx,fmt2
mov rdx,rax
call printf

<尾>
```
