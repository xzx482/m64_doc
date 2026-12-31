# 汇编 · 递归-进制转换

## 48 递归-进制转换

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
call printf
jmp done

last:
③
call printf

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
| 十六 | 16 | `lea r8,b`<br>`movzx rdx,byte ptr [r8+rsi]`<br>`lea rcx,fmt2` | `lea r8,b`<br>`movzx rdx,byte ptr [r8+rbx]`<br>`lea rcx,fmt2` |
| 五 | 5 | `lea rcx,fmt`<br>`mov rdx,rsi` | `lea rcx,fmt`<br>`mov rdx,rbx` |

### 描述版

①：几进制

②：递归返回后输出当前位

③：只剩一位时输出最高位
