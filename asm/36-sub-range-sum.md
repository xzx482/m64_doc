# 汇编 · 子程序-区间条件求和

## 36 子程序-区间条件求和

**特征**：`编写子程序Sum{}求整数...`

### 模板

```asm
<头>
.data
numa dq ?
numb dq ?
Infmt byte '%I64d %I64d',0
Outfmt byte '%I64d',0

.code
① proc
mov rsi,rdx
xor r9d,r9d
mov ebx,②
lst:
cmp rcx,rsi
jge led
mov rax,rcx
cqo
idiv rbx
cmp rdx,③
jne nu
add r9,rcx
nu:
inc rcx
jmp lst
led:
mov rax,r9
ret
① endp

main proc
...
```

### 简单版

| 区分点 | ① | ② | ③ |
| --- | --- | --- | --- |
| D4R0 | SumD4R0 | 4 | 0 |
| D4R1 | SumD4R1 | 4 | 1 |
| D4R2 | SumD4R2 | 4 | 2 |
| D4R3 | SumD4R3 | 4 | 3 |
| Multiple5 | SumMultiple5 | 5 | 0 |
| Multiple7 | SumMultiple7 | 7 | 0 |

### 描述版

调用时 `rcx=numa`、`rdx=numb`；模板把终点存到 `rsi`，`r9` 累加。

① 是子程序名；② 是除数；③ 是要求的余数，整除填 0。

用 `idiv rbx` 求余，`rdx` 与 ③ 比较。区间是 `numa<=x<numb`，所以到 `numb` 就停，用 `jge led`。
