# 汇编 · 内嵌汇编-字符串复制或移位

## 39 内嵌汇编-字符串复制或移位

**特征**：`键盘输入一串字符给数组a...`

### 模板

```asm
...
__asm
{
/*【*/
lea esi,a
lea edi,①
add ②,i
mov ecx,0

③

l1:
mov al,[esi+ecx]
mov [edi+ecx],al
④c ecx
cmp ⑤
j⑥ l1
/*】*/
}
...
```

### 简单版

| 区分点 | ① | ② | ③ | ④ | ⑤ | ⑥ |
| --- | --- | --- | --- | --- | --- | --- |
| 复制 | b | esi | — | inc | ecx,n | l |
| 后移 i 位 | a | edi | `l0:`<br>`inc ecx`<br>`cmp byte ptr [esi+ecx],0`<br>`jne l0` | dec | ecx,0 | ge |
| 删除前 i 个 | a | esi | — | inc | al,0 | ne |

### 注

复制按 `n` 结束，删除按结束符 `0` 结束；后移先找串尾（连同结束符 0），再倒着搬，最后 `ecx` 会减到 -1，避免覆盖还没搬的字符。
