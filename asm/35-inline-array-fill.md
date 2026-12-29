# 汇编 · 内嵌汇编-数组填充

## 35 内嵌汇编-数组填充

**特征**：`键盘输入...然后用2n个{}填充数组{}[81]。`

### 模板

```asm
...
__asm
{
/*【*/
lea edi,①
mov ecx,n
imul ecx,2
②

lst:
mov [edi],al
③
add edi,④
dec ecx
jnz lst
/*】*/
}
...
```

### 简单版

| 区分点 | ① | ② | ③ | ④ |
| --- | --- | --- | --- | --- |
| 词语 | s | `lea esi,a`<br>`mov al,[esi]`<br>`mov bl,[esi+1]`<br>`mov ah,[esi+2]`<br>`mov bh,[esi+3]` | `mov [edi+1],bl`<br>`mov [edi+2],ah`<br>`mov [edi+3],bh` | 4 |
| 汉字 | s | `lea esi,a`<br>`mov al,[esi]`<br>`mov bl,[esi+1]` | `mov [edi+1],bl` | 2 |
| 字符c | a | `mov al,c` | — | 1 |

### 注

数组已用 `{0}` 清零，填充后剩下的 0 就是结束符，不必再写 `mov [edi],0`。

如果确定判题只检查最终输出，可以在 `/*【*/` 后先写 `}`、在 `/*】*/` 前写 `{`，中间用 C 循环：

```c
for (int i = 0; i < n * 2; i++)
    for (int j = 0; j < 单元字节数; j++)
        目标数组[i * 单元字节数 + j] = 源[j];
```

`字符c` 的情况直接填 `c`。`汉字`/`词语` 的来源是 `a`，单元字节数为 2/4。这样可能被判为不得分，只有确定能通过时再用。
