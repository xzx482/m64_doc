# 汇编 · 递归-进制转换

## 48 递归-进制转换

**特征**：`编一函数fun(int n)...输出n的{几}进制数。`

### 模板

```asm
<头>
.data
fmt byte '%I64d',0
fo byte '%c',0
t byte '0123456789ABCDEF',0

.code
fun proc
sub rsp,28h
mov rax,rcx
mov rdx,0
mov rcx,①
div rcx
mov [rsp+20h],rdx
mov rcx,rax
test rax,rax
jz pr
call fun
pr:
mov rdx,[rsp+20h]
lea r8,t
movzx rdx,byte ptr [r8+rdx]
lea rcx,fo
call printf
add rsp,28h
ret
fun endp

main proc
...
```

### 简单版

| 区分点 | ① |
| --- | --- |
| 十六 | 16 |
| 五 | 5 |

### 描述版

①：几进制

### 注

- 直接做一次除法：余数是当前要输出的位；商为 0 时不再递归，否则先递归商，返回后输出余数。不再需要“n 小于进制就单独输出”的分支。
- 函数里不再用 `rbx`、`rsi` 保存 n 和余数：余数放在本函数自己的 `[rsp+20h]`，`sub rsp,28h` 同时提供调用用的影子空间和对齐。
- 两题都改为用 `%c` 逐位输出字符：`t` 是数字字符表，五进制和十六进制共用同一套代码，只有①不同。
- 7817 的框架没有 `fmt2`、`b`，7818 的框架已有；两题统一另加 `fo`、`t`，避免与框架里的名字冲突。框架原有的 `fmt byte '%I64d',0` 保留不用。
