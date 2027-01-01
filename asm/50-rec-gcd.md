# 汇编 · 递归-最大公约数

## 50 递归-最大公约数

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
mov rax,rcx
l:
cmp rdx,0
je done
mov r8,rdx
cdq
div r8
mov rax,r8
jmp l
done:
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
