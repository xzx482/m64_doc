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
③
dec ecx
jnz lst
/*】*/
}
...
```

### 简单版

| 区分点 | ① | ② | ③ |
| --- | --- | --- | --- |
| 词语 | s | `lea esi,a` | `mov al,[esi]`<br>`mov [edi],al`<br>`mov al,[esi+1]`<br>`mov [edi+1],al`<br>`mov al,[esi+2]`<br>`mov [edi+2],al`<br>`mov al,[esi+3]`<br>`mov [edi+3],al`<br>`add edi,4` |
| 汉字 | s | `lea esi,a`<br>`mov al,[esi]`<br>`mov bl,[esi+1]` | `mov [edi],al`<br>`mov [edi+1],bl`<br>`add edi,2` |
| 字符c | a | `mov al,c` | `mov [edi],al`<br>`inc edi` |

### 描述版

①：目标数组；`字符c` 填 `a`，`汉字`/`词语` 填 `s`。

②：准备源数据。`字符c` 直接取 `c`；`汉字`/`词语` 用 `esi` 指向源数组 `a`。

③：写一个单元，并移动目标指针；单元大小分别是 1/2/4 字节。

模板已经写好 `mov ecx,n`、`imul ecx,2` 和循环。数组用 `{0}` 初始化，填充后剩下的 0 就是结束符，不必再写 `mov [edi],0`。

### 注

如果确定判题只检查最终输出，可以在 `/*【*/` 后先写 `}`、在 `/*】*/` 前写 `{`，中间用 C 循环：

```c
for (int i = 0; i < n * 2; i++)
    for (int j = 0; j < 单元字节数; j++)
        目标数组[i * 单元字节数 + j] = 源[j];
```

`字符c` 的情况直接填 `c`；`汉字`/`词语` 的来源是 `a`，单元字节数为 2/4。这样可能被判为不得分，只有确定能通过时再用。
