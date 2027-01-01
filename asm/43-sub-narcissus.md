# 汇编 · 子程序-判断水仙花数

## 43 子程序-判断水仙花数

**特征**：`编一函数fun(int num)...水仙花数...`

### 代码

```asm
<头>
.data
fmt byte '%I64d',0
fmt2 byte '%s',0
number dq 0
s1 byte '是水仙花数',0
s2 byte '不是水仙花数',0

.code
fun proc
sub rsp,28h
mov eax,ecx
mov r9d,10
xor r8d,r8d
l:
xor edx,edx
div r9d
mov r10d,edx
imul r10d,r10d
imul r10d,edx
add r8d,r10d
cmp eax,0
jnz l

cmp r8d,ecx
jz it

lea rcx,s2
jmp ed

it:
lea rcx,s1

ed:
call printf
add rsp,28h
ret
fun endp

main proc
...
```

### 注

`ecx` 保留原数，`r8d` 累加各位立方和；`eax` 存除以 10 的商，`edx` 取当前位。循环每轮先取末位，再判断商
