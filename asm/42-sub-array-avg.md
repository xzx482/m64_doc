# 汇编 · 子程序-数组求和或平均

## 42 子程序-数组求和或平均

**特征**：`编写子程序求若干...`

### 模板

```asm
...
.code
SumN①Shu proc
mov rax,0
mov r8,0

lst:
dec rdx
jl led
mov rbx,[rcx]
add rcx,8
test rbx,②
j③ lst

add rax,rbx
inc r8
jmp lst

led:
cmp r8,0
je zed
cqo
idiv r8

zed:
ret
SumN①Shu endp ;这里还是①

main proc
...
```

### 简单版

| 区分点 | ① | ② | ③ |
| --- | --- | --- | --- |
| 负整数 | Fu | `rbx` | `ge` |
| 偶数 | Ji | `1` | `ne` |
| 奇数 | Ji | `1` | `e` |
| 正整数 | Zheng | `rbx` | `le` |

### 描述版

①：子程序名的一部分

②、③：筛选条件，`test rbx,②` 后满足 ③ 时跳过该数，直接看表格可能更简单。
