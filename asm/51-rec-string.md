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
mov al,[rcx+r8]
cmp al,0
jz ned
cmp al,dl
jne next
③
next:
inc r8
jmp l

ned:
④
ret
① endp

main proc
...
```

### 简单版

| 区分点 | ① | ② | ③ | ④ |
| --- | --- | --- | --- | --- |
| Pos | Pos | — | `mov rax,r8`<br>`ret` | `mov rax,-1` |
| count | count | `xor eax,eax`<br>`xor r8d,r8d` | `inc rax` | — |

### 描述版

①：函数名

②：count 清空 `rax`、`r8`，Pos 留空

③：count 填 `inc rax`，Pos 返回 `r8`

④：count 留空，Pos 返回 -1
