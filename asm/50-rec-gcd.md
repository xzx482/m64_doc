# 汇编 · 递归-最大公约数

## 50 递归-最大公约数

**特征**：`编一函数gcd(m,n)...`

### 代码

```asm
...
.code
gcd proc
mov rax,rcx
l:
cmp rdx,0
je ed
mov r8,rdx
cdq
div r8
mov rax,r8
jmp l
done:
ret
gcd endp

main proc
...
```
