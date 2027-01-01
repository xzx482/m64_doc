# 汇编 · 递归-字符串

## 51 递归-字符串

**特征**：`编一函数{count/Pos}(char *s,char x...)`

### 模板

```asm
...
.code
① proc
②

l:
mov bl,[rcx+r8]
cmp bl,0
jz ned
cmp bl,dl
jne next
③
next:
inc r8
jmp l

ned:
④
ret
① endp ;这里还是①

main proc
...
```

### 简单版

| 区分点 | ① | ② | ③ | ④ |
| --- | --- | --- | --- | --- |
| Pos | Pos | — | `mov rax,r8`<br>`ret` | `mov rax,-1` |
| count | count | `mov eax,0`<br>`mov r8d,0` | `inc rax` | — |

### 描述版

①：函数名

②：count 清空 `rax`、`r8`，Pos 留空

③：count 填 `inc rax`，Pos 返回 `r8`

④：count 留空，Pos 返回 -1
