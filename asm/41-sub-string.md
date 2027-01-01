# 汇编 · 子程序-字符串拷贝或连接

## 41 子程序-字符串拷贝或连接

**特征**：`编一串{拷贝/连接}子程序...`

### 模板

```asm
...
.code
str① proc
mov r8,rcx

l0:
mov al,[rcx]
cmp al,0
je l1
inc rcx
jmp l0

l1:
mov al,[rdx]
cmp al,0
je led
mov ah,al
②
sub ah,③
cmp ah,④
j⑤ copy
jmp skip
copy:
mov [rcx],al
inc rcx
skip:

inc rdx
jmp l1

led:
mov byte ptr [rcx],0
mov rax,r8
ret
str① endp ;这里还是①

main proc
...
```

### 简单版

| 区分点 | ① | ② | ③ | ④ | ⑤ |
| --- | --- | --- | --- | --- | --- |
| 拷贝 非数字字符 | cpy | — | `'0'` | `9` | `a` |
| 拷贝 非字母 | cpy | `or ah,32` | `'a'` | `25` | `a` |
| 拷贝 字母 | cpy | `or ah,32` | `'a'` | `25` | `be` |
| 拷贝 字母和数字 | cpy | `sub ah,'0'`<br>`cmp ah,9`<br>`jbe copy`<br>`mov ah,al`<br>`or ah,32` | `'a'` | `25` | `be` |
| 连接 小写字母 | cat | — | `'a'` | `25` | `be` |
| 连接 字母 | cat | `or ah,32` | `'a'` | `25` | `be` |

### 描述版

①：函数名去掉 `str`

②③④⑤：过滤逻辑，详见`注`和[汇编指令说明-比较和条件跳转](/appendix/instructions#比较和条件跳转)。




### 注

拷贝和连接共用同一段代码，连接可替代拷贝

特殊的指令：
- `or ah,32`：大写转小写
- `sub ah,'a'`、`cmp ah,25`：判断字母
- `sub ah,'0'`、`cmp ah,9`：判断数字。
