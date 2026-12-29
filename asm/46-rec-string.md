# 汇编 · 递归-字符串

## 46 递归-字符串

**特征**：`编一函数{count/Pos}(char *s,char x...)`

### 模板

```asm
<头>
.data
fmt byte ⑤,0
fmt2 byte '%I64d',0
s byte 80 dup(0)
x byte ?
n dq 0
i dq 0

.code
① proc
②
l:
mov al,[rcx+r8]
test al,al
jz none
cmp al,dl
jne next
③
next:
inc r8
jmp l
none:
④
ret
① endp

main proc
...
```

### 简单版

| 区分点 | ① | ② | ③ | ④ | ⑤ |
| --- | --- | --- | --- | --- | --- |
| Pos | Pos | — | `mov rax,r8`<br>`ret` | `mov rax,-1` | `'%s %c %I64d'` |
| count | count | `xor eax,eax`<br>`xor r8d,r8d` | `inc rax` | — | `'%s %c'` |

### 描述版

两个函数都用循环；题目文字虽写递归，循环更短。

`rcx=s`，`dl=x`，`r8` 是下标；`al` 是当前字符，0 表示串尾。

① 是函数名；② 是初始化；③ 是找到时的动作；④ 是没找到时的动作。

- count：② 清空 `rax` 和 `r8`；③ 计数加一；④ 不写，直接返回 `rax`
- Pos：② 不写，`r8` 就是起始下标 `i`；③ 直接返回 `r8`；④ 返回 -1

⑤ 是题目 main 的输入格式串。
