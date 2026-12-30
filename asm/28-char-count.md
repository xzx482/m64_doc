# 汇编 · 一类字符计数

## 28 一类字符计数

**特征**：`编程求若干字符串...`

### 代码

```asm
<头>
.data
fi db '%c',0
fo db '%d',10,0
ff db '%I64d',0
n dq 0
s dq 0

.code
main proc
sub rsp,28h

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

cmp s,' '
jne iel
lea rcx,fo
mov rdx,n
call printf

mov n,0
jmp lst

iel:
cmp s,'a'
jl lst
cmp s,'z'
jg lst
inc n

jmp lst

led:

lea rcx,fo
mov rdx,n
call printf

<尾>
```
