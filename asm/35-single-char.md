# 汇编 · 单个字符计数

## 35 单个字符计数

**特征**：`输入一个字符和一个不含空格的字符串...`

### 代码

```asm
<头>
.data
fi db '%c',0
fo1 db "'",0
fo2 db '中有%d个"%c"字符',10,0
ff db '%I64d',0
n dq 0
s dq 0
d dq 0

.code
main proc
sub rsp,28h

lea rcx,fi
lea rdx,d
call scanf

lea rcx,fi
lea rdx,s
call scanf

lea rcx,fo1
call printf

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

lea rcx,fi
mov rdx,s
call printf

mov rax,s
cmp rax,d
jne lst
inc n

jmp lst

led:

lea rcx,fo1
call printf

lea rcx,fo2
mov rdx,n
mov r8,d
call printf

<尾>
```
