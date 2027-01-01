# 汇编 · 递归-连乘

## 49 递归-连乘

**特征**：`编一函数fun(int n)...奇数乘积...`

### 代码

```asm
...
.code
fun proc
mov rax,1

l:
imul rax,rcx
sub rcx,2
jg l

ret
fun endp

main proc
...
```
