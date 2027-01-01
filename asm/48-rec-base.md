# 汇编 · 递归-进制转换

## 48 递归-进制转换

**特征**：`编一函数fun(int n)...输出n的{几}进制数。`

### 模板

```asm
...

fun proc
push rdx
sub rsp,20h

mov rax,rcx
cdq
mov rcx,①
div rcx

cmp rax,0
jz ed

mov rcx,rax
call fun

ed:
lea rcx,fmt②
③
call printf

add rsp,20h
pop rdx
ret
fun endp

main proc
...
```

### 简单版

| 区分点 | ① | ② | ③ |
| --- | --- | --- | --- |
| 十六 | 16 | 2 | `lea r8,b`<br>`movzx rdx,byte ptr [r8+rdx]` |
| 五 | 5 | - | - |

