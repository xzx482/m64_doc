# 汇编 · 递归-二叉树遍历

## 46 递归-二叉树遍历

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
