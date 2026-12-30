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
mov r8,rcx
mov esi,ecx
mov edi,10
xor ecx,ecx
lst:
cmp esi,0
jle led
mov eax,esi
cdq
idiv edi
mov esi,eax
mov ebx,edx
mov eax,ebx
imul eax,ebx
imul eax,ebx
add ecx,eax
jmp lst
led:
cmp ecx,r8d
jne np
lea rcx,fmt2
lea rdx,s1
call printf
jmp ped
np:
lea rcx,fmt2
lea rdx,s2
call printf
ped:
add rsp,28h
ret
fun endp

main proc
...
```
