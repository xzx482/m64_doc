# 汇编 · 一类字符计数

## 29 一类字符计数

**特征**：`编程求若干字符串...`

### 模板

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
①
jmp lst

led:

lea rcx,fo
mov rdx,n
call printf

<尾>
```

### 简单版

| 区分点 | ① |
| --- | --- |
| 小写字母的个数 | `cmp s,'a'`<br>`jl lst`<br>`cmp s,'z'`<br>`jg lst`<br>`inc n` |
| 字符串长度 | `inc n` |

### 描述版

①：字符串长度直接 `inc n`；小写字母先判断 `'a'` 到 `'z'`，再 `inc n`。
