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
② proc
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
② endp

main proc
...
```

### 简单版

| 区分点 | ① | ② | ③ |
| --- | --- | --- | --- |
| 负整数的平均 | `'负整数的平均为%I64d'` | SumNFuShu | `cmp rbx,0`<br>`jge nu` |
| 偶数平均 | `'偶数平均为%I64d'` | SumNJiShu | `mov r9,rbx`<br>`and r9,1`<br>`cmp r9,0`<br>`jne nu` |
| 奇数平均 | `'奇数平均为%I64d'` | SumNJiShu | `mov r9,rbx`<br>`and r9,1`<br>`cmp r9,0`<br>`je nu` |
| 正整数的平均 | `'正整数的平均为%I64d'` | SumNZhengShu | `cmp rbx,0`<br>`jle nu` |

### 描述版

① 是输出提示语（带引号）。② 是题目给的子程序名。③ 是筛选条件；不满足就跳到 `nu`。

调用时 `rcx=数组首址`、`rdx=元素个数`，元素按 8 字节取。`r8` 计数，计数为 0 时返回 0，否则 `idiv r8` 求平均。

如果只求和，去掉计数和最后的除法即可。
