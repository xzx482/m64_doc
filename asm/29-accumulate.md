# 汇编 · 运算后累加

## 29 运算后累加

**特征**：`编程求若干对整数(x、y)的...`

### 代码

```asm
<头>
.data
fi db '%d %d',0
fo db '%d',0
ff db '%I64d',0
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
