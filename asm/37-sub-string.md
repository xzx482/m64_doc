# 汇编 · 子程序-字符串拷贝或连接

## 37 子程序-字符串拷贝或连接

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
① proc
mov r8,rcx
②
l2:
mov al,[rdx]
cmp al,0
je led
③
copy:
mov [rcx],al
inc rcx
skip:
inc rdx
jmp l2
led:
mov byte ptr [rcx],0
mov rax,r8
ret
① endp

main proc
...
```

### 简单版

| 区分点 | ① | ② | ③ |
| --- | --- | --- | --- |
| 拷贝 非数字字符 | strcpy | — | `cmp al,'0'`<br>`jb copy`<br>`cmp al,'9'`<br>`jbe skip`<br>`jmp copy` |
| 拷贝 非字母 | strcpy | — | `cmp al,'a'`<br>`jb chk1`<br>`cmp al,'z'`<br>`jbe skip`<br>`chk1:`<br>`cmp al,'A'`<br>`jb copy`<br>`cmp al,'Z'`<br>`jbe skip`<br>`jmp copy` |
| 拷贝 字母 | strcpy | — | `cmp al,'A'`<br>`jb chk1`<br>`cmp al,'Z'`<br>`jbe copy`<br>`chk1:`<br>`cmp al,'a'`<br>`jb skip`<br>`cmp al,'z'`<br>`jbe copy`<br>`jmp skip` |
| 拷贝 字母和数字 | strcpy | — | `cmp al,'A'`<br>`jb chk1`<br>`cmp al,'Z'`<br>`jbe copy`<br>`chk1:`<br>`cmp al,'a'`<br>`jb chk2`<br>`cmp al,'z'`<br>`jbe copy`<br>`chk2:`<br>`cmp al,'0'`<br>`jb skip`<br>`cmp al,'9'`<br>`jbe copy`<br>`jmp skip` |
| 连接 小写字母 | strcat | `l0:`<br>`mov al,[rcx]`<br>`cmp al,0`<br>`je l1`<br>`inc rcx`<br>`jmp l0`<br>`l1:` | `cmp al,'a'`<br>`jb skip`<br>`cmp al,'z'`<br>`jbe copy`<br>`jmp skip` |

### 描述版

`rcx=string1`、`rdx=string2`；`r8` 保存原 `string1` 首址，最后返回它。

① 是子程序名。② 只在连接时用：先把 `rcx` 移到 `string1` 末尾；拷贝时留空。

③ 是过滤条件：命中就跳到 `copy`，否则跳到 `skip`。

- 只留/追加某类字符：在它的范围内跳到 `copy`，其余 `skip`
- 非某类字符：在它的范围内跳到 `skip`，其余 `copy`
