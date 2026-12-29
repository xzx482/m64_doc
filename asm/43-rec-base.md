# 汇编 · 递归-进制转换

## 43 递归-进制转换

**特征**：`编一函数fun(int n)...输出n的{几}进制数。`

### 模板

```asm
<头>
.data
fmt byte '%I64d',0
fmt2 byte '%c',0
b byte '0123456789ABCDEF',0
n dq 0

.code
fun proc
push rbx
push rsi
sub rsp,28h

mov rbx,rcx
cmp rbx,①
jb last

mov rax,rbx
mov rdx,0
mov rcx,①
div rcx
mov rsi,rdx
mov rcx,rax
call fun

②
jmp done

last:
③

done:
add rsp,28h
pop rsi
pop rbx
ret
fun endp

main proc
...
```

### 简单版

| 区分点 | ① | ② | ③ |
| --- | --- | --- | --- |
| 十六 | 16 | `lea r8,b`<br>`movzx rdx,byte ptr [r8+rsi]`<br>`lea rcx,fmt2`<br>`call printf` | `lea r8,b`<br>`movzx rdx,byte ptr [r8+rbx]`<br>`lea rcx,fmt2`<br>`call printf` |
| 五 | 5 | `lea rcx,fmt`<br>`mov rdx,rsi`<br>`call printf` | `lea rcx,fmt`<br>`mov rdx,rbx`<br>`call printf` |

### 描述版

① 是进制。② 是递归返回后输出当前位；③ 是只剩一位时输出最高位。

先递归再打印，所以结果是正序。`cmp rbx,①; jb last` 是只剩一位；`div rcx` 把余数放到 `rdx`。

五进制直接用 `fmt` 打印数字；十六进制查 `b` 表，再用 `fmt2` 打印字符。
