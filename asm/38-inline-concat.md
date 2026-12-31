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
rep movsb

lea esi,b
mov ecx,m
rep movsb
/*】*/
}
...
```

### 注

`rep`指令说明见 [汇编指令说明-字符串操作指令说明](/appendix/instructions#字符串操作指令说明)。
