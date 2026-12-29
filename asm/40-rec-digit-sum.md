# 汇编 · 递归-数位和统计

## 40 递归-数位和统计

**特征**：`编一函数fun(int n)，用归递方法实现求十进制数中{}数字和...`

### 模板

```asm
<头>
.data
fmt byte '%I64d',0
n dq 0

.code
fun proc
mov r9,0
mov r8,10
l:
cmp rcx,0
je done
mov rax,rcx
mov rdx,0
div r8
mov rcx,rax
①
skip:
jmp l
done:
mov rax,r9
ret
fun endp

main proc
...
```

### 简单版

| 区分点 | ① |
| --- | --- |
| 各位值为偶数 | `test rdx,1`<br>`jnz skip`<br>`add r9,rdx` |
| 能被3整除 | `mov r11,rdx`<br>`mov rax,rdx`<br>`mov rdx,0`<br>`mov r10,3`<br>`div r10`<br>`test rdx,rdx`<br>`jnz skip`<br>`add r9,r11` |

### 描述版

题目文字写递归，这里用循环更短。

每次 `div r8` 取个位，`rdx` 是个位、`rcx` 是商；① 判断这一位要不要加入 `r9`。

7816 里 `div` 会覆盖 `rdx`，所以先把个位存到 `r11`。
