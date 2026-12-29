# 汇编 · 子程序-数组求和或平均

## 38 子程序-数组求和或平均

**特征**：`编写子程序求若干...`

### 模板

```asm
<头>
.data
arr dq 80 Dup(0)
Infmt byte '%I64d',0
Outfmt byte ①,0

.code
Sum② proc
xor rsi,rsi
xor rax,rax
xor r8,r8
lst:
cmp rsi,rdx
jae led
mov rbx,[rcx+rsi*8]
③
add rax,rbx
inc r8
nu:
inc rsi
jmp lst
led:
cmp r8,0
je zed
cqo
idiv r8
ret
zed:
xor rax,rax
ret
Sum② endp

main proc
...
```

### 简单版

| 区分点 | ① | ② | ③ |
| --- | --- | --- | --- |
| 负整数的平均 | `'负整数的平均为%I64d'` | NFuShu | `cmp rbx,0`<br>`jge nu` |
| 偶数平均 | `'偶数平均为%I64d'` | NJiShu | `mov r9,rbx`<br>`and r9,1`<br>`cmp r9,0`<br>`jne nu` |
| 奇数平均 | `'奇数平均为%I64d'` | NJiShu | `mov r9,rbx`<br>`and r9,1`<br>`cmp r9,0`<br>`je nu` |
| 正整数的平均 | `'正整数的平均为%I64d'` | NZhengShu | `cmp rbx,0`<br>`jle nu` |

### 描述版

①：输出提示语（带引号）

②：子程序名去掉 `Sum`

③：筛选条件
