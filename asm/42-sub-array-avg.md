# 汇编 · 子程序-数组求和或平均

## 42 子程序-数组求和或平均

**特征**：`编写子程序求若干...`

### 模板

```asm
<头>
.data
arr dq 80 Dup(0)
Infmt byte '%I64d',0
Outfmt byte '①平均为%I64d'',0

.code
SumN②Shu proc
xor rax,rax
xor r8,r8
lst:
dec rdx
jl led
mov rbx,[rcx]
add rcx,8
test rbx,③
j④ nu
add rax,rbx
inc r8
nu:
jmp lst
led:
cmp r8,0
je zed
cqo
idiv r8
zed:
ret
SumN②Shu endp ;这里还是②

main proc
...
```

### 简单版

| 区分点 | ① | ② | ③ | ④ |
| --- | --- | --- | --- | --- |
| 负整数 | `负整数的` | Fu | `rbx` | `ge` |
| 偶数 | `偶数` | Ji | `1` | `ne` |
| 奇数 | `奇数` | Ji | `1` | `e` |
| 正整数 | `正整数的` | Zheng | `rbx` | `le` |

### 描述版

①：输出提示语（带引号）

②：子程序名的一部分

③、④：筛选条件，`test rbx,③` 后满足 ④ 时跳过该数，直接看表格可能更简单。
