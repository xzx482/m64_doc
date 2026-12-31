# 汇编 · 内嵌汇编-数组填充

## 37 内嵌汇编-数组填充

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
rep stos③
/*】*/
}
...
```

### 简单版

| 区分点 | ① | ② | ③ |
| --- | --- | --- | --- |
| 词语 | s | `lea esi,a`<br>`mov eax,[esi]` | d |
| 汉字 | s | `lea esi,a`<br>`mov ax,[esi]` | w |
| 字符c | a | `mov al,c` | b |

### 注

`rep`指令说明见 [汇编指令说明-字符串操作指令说明](/appendix/instructions#字符串操作指令说明)。