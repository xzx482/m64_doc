# 汇编 · 递归-数位和统计

## 45 递归-数位和统计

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
mov r10,②
l:
cmp rcx,0
je ed
mov rax,rcx
cdq
div r8
mov rcx,rax
mov r11,rdx
mov rax,rdx
cdq
div r10
cmp rdx,0
jnz skip
add r9,r11
skip:
jmp l
ed:
mov rax,r9
ret
fun endp

main proc
...
```

### 简单版

| 区分点 | ② |
| --- | --- |
| 各位值为偶数 | `2` |
| 能被3整除 | `3` |
