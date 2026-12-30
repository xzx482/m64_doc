# 汇编 · 递归-字符串

## 51 递归-字符串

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

①：函数名

②：count 清空 `rax`、`r8`，Pos 留空

③：count 填 `inc rax`，Pos 返回 `r8`

④：count 留空，Pos 返回 -1

⑤：输入格式串
