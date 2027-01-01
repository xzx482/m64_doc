# 汇编 · 递归-数位输出

## 44 递归-数位输出

**特征**：`编一函数fun(int n)...各位数字输出。`

### 模板

```asm
...
.code
fun proc
push rbx
sub rsp,20h

mov rbx,rcx
cmp rbx,10
jb ed

mov rax,rbx
mov rdx,0
mov rcx,10
div rcx
mov rbx,rdx
mov rcx,rax
call fun

ed:
lea rcx,①
mov rdx,rbx
call printf

add rsp,20h
pop rbx
ret
fun endp

main proc
...
```

### 简单版

| 区分点 | ① |
| --- | --- |
| 逗号分隔 | outfmt |
| 空格分隔 | fmt |
