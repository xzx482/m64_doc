# 汇编 · 子程序-字符串拷贝或连接

## 41 子程序-字符串拷贝或连接

**特征**：`编一串{拷贝/连接}子程序...`

### 模板

```asm
<头>
.data
fmt byte '%s',0
fmt1 byte '%s %s',0
fmt2 byte '%s',0
string1 byte 80 Dup(0)
string2 byte 80 Dup(0)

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

| 区分点 | ① | ② |
| --- | --- | --- |
| 拷贝 非数字字符 | cpy | `sub ah,'0'`<br>`cmp ah,9`<br>`ja copy` |
| 拷贝 非字母 | cpy | `or ah,32`<br>`sub ah,'a'`<br>`cmp ah,25`<br>`ja copy` |
| 拷贝 字母 | cpy | `or ah,32`<br>`sub ah,'a'`<br>`cmp ah,25`<br>`jbe copy` |
| 拷贝 字母和数字 | cpy | `or ah,32`<br>`sub ah,'a'`<br>`cmp ah,25`<br>`jbe copy`<br>`mov ah,al`<br>`sub ah,'0'`<br>`cmp ah,9`<br>`jbe copy` |
| 连接 小写字母 | cat | `sub ah,'a'`<br>`cmp ah,25`<br>`jbe copy` |
| 连接 字母 | cat | `or ah,32`<br>`sub ah,'a'`<br>`cmp ah,25`<br>`jbe copy` |

### 描述版

①：函数名去掉 `str`

②③④⑤：过滤逻辑，详见`注`和[汇编指令说明-比较和条件跳转](/appendix/instructions#比较和条件跳转)。




### 注

拷贝和连接共用同一段代码，连接可替代拷贝

特殊的指令：
- `or ah,32`：大写转小写
- `sub ah,'a'`、`cmp ah,25`：判断字母
- `sub ah,'0'`、`cmp ah,9`：判断数字。
