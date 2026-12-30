# 汇编 · 内嵌汇编-字符串复制或移位

## 39 内嵌汇编-字符串复制或移位

**特征**：`键盘输入一串字符给数组a...`

### 模板（复制、删除）

```asm
...
__asm
{
/*【*/
lea esi,a
add esi,i
lea edi,①
②

lst:
mov al,[esi]
mov [edi],al
inc esi
inc edi
③
jnz lst
/*】*/
}
...
```

### 简单版

| 区分点 | ① | ② | ③ |
| --- | --- | --- | --- |
| 复制 | b | `mov ecx,n` | `dec ecx` |
| 删除前 i 个 | a | — | `cmp al,0` |

### 后移

```asm
...
__asm
{
/*【*/
lea esi,a
mov ecx,0

lst1:
mov al,[esi]
add esi,1
add ecx,1
cmp al,0
jnz lst1

mov edi,esi
add edi,i
add ecx,1

lst2:
mov al,[esi]
mov [edi],al
dec esi
dec edi
dec ecx
jnz lst2
/*】*/
}
...
```

### 注

删除前 i 个是边拷边判 0，结束符也会一起搬到新位置；后移要先求串长（连同结束符 0），再从末尾倒着搬，避免覆盖还没搬的字符。
