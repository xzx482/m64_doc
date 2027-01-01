# 汇编 · 递归-二叉树遍历

## 46 递归-二叉树遍历

**特征**：`设有一棵{(完全)}二叉树...`

### 模板

```asm
<头>
.data
s db 256 dup(0)
fi db '%s',0
fo db '%c',0

.code
fun proc
push rsi
sub rsp,20h

mov rsi,rcx
mov al,[rbx+rsi]
test al,al
jz ed
cmp al,'^'
je ed

①

lea rcx,[rsi*2+1]
call fun

lea rcx,[rsi*2+2]
call fun

②

ed:
add rsp,20h
pop rsi
ret
fun endp

main proc
sub rsp,28h
lea rcx,fi
lea rdx,s
call scanf

lea rbx,s
mov rcx,0
call fun

<尾>
```

### 简单版

| 区分点 | ① | ② |
| --- | --- | --- |
| 完全 后序 | — | `lea rcx,fo`<br>`movzx rdx,byte ptr [rbx+rsi]`<br>`call printf` |
| 先序 | `lea rcx,fo`<br>`movzx rdx,byte ptr [rbx+rsi]`<br>`call printf` | — |

### 描述版

先序在①处打印，后序在②处打印。打印语句如下
```
lea rcx,fo
movzx rdx,byte ptr [rbx+rsi]
call printf
```

### 注

`main` 先用 `lea rbx,s` 把数组基址放进 `rbx`，`fun` 及 `printf` 都不会改动它；`fun` 的参数只是结点下标。

`s` 留出 256 字节并全部清零，`scanf` 写入的字符串末尾也有 0，因此子结点下标超过串长时读到的是 0。遇到 0 或 `^` 都直接返回；完全二叉树没有 `^`，统一保留这个判断，先序和后序就只差打印结点的位置。
