# 汇编 · 递归-二叉树遍历

## 41 递归-二叉树遍历

**特征**：`设有一棵{(完全)}二叉树...`

### 模板

```asm
<头>
strlen proto
.data
s db 80 dup(0)
fi db '%s',0
fo db '%c',0

.code
fun proc
push rbx
push rsi
push rdi
sub rsp,20h

cmp rdx,r8
jae ed

mov rbx,rcx
mov rsi,rdx
mov rdi,r8

①

ed:
add rsp,20h
pop rdi
pop rsi
pop rbx
ret
fun endp

main proc
sub rsp,28h
lea rcx,fi
lea rdx,s
call scanf

lea rcx,s
call strlen

lea rcx,s
mov rdx,0
mov r8,rax
call fun

<尾>
```

### 简单版

| 区分点 | ① |
| --- | --- |
| 完全 后序 | `mov rcx,rbx`<br>`lea rdx,[rsi*2+1]`<br>`mov r8,rdi`<br>`call fun`<br><br>`mov rcx,rbx`<br>`lea rdx,[rsi*2+2]`<br>`mov r8,rdi`<br>`call fun`<br><br>`lea rcx,fo`<br>`movzx rdx,byte ptr [rbx+rsi]`<br>`call printf` |
| 先序 | `movzx rdx,byte ptr [rbx+rsi]`<br>`cmp rdx,'^'`<br>`je skip`<br>`lea rcx,fo`<br>`call printf`<br>`skip:`<br><br>`mov rcx,rbx`<br>`lea rdx,[rsi*2+1]`<br>`mov r8,rdi`<br>`call fun`<br><br>`mov rcx,rbx`<br>`lea rdx,[rsi*2+2]`<br>`mov r8,rdi`<br>`call fun` |

### 描述版

① 是遍历顺序：先序为“当前、左、右”，后序为“左、右、当前”。

函数参数是 `rcx=串首址`、`rdx=当前下标`、`r8=长度`；左子下标是 `2*i+1`，右子是 `2*i+2`；下标到长度就返回。

`^` 表示空结点，先序打印前要跳过；完全二叉树没有 `^`，后序不用判断。
