# 汇编 · 内嵌汇编-字符串连接

## 38 内嵌汇编-字符串连接

**特征**：`键盘输入a和b两串字符...`

### 代码

```asm
...
__asm
{
/*【*/
lea esi,a
lea edi,c
mov ecx,n

lst1:
mov al,[esi]
mov [edi],al
inc esi
inc edi
dec ecx
jnz lst1

lea esi,b
lea edi,c
add edi,n
mov ecx,m

lst2:
mov al,[esi]
mov [edi],al
inc esi
inc edi
dec ecx
jnz lst2
/*】*/
}
...
```

### 注

`n`、`m` 已由 C 的 `strlen` 算好，`c` 已用 `{0}` 清零，第二段把 `edi` 加上 `n` 接在 `a` 后面。
