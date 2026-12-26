# 汇编 · 整数运算

## 23 整数运算

**特征**：`键盘输入整数x、y、z的值...`

### 模板

```asm
<头>
.data
fi db '%d %d %d',0
fo db '①',0
x dd 0
y dd 0
z dd 0
n dd 0

.code
main proc
sub rsp,38h

lea rcx,fi
lea rdx,x
lea r8,y
lea r9,z
call scanf

②

lea rcx,fo
mov edx,x
mov r8d,③
mov r9d,④
movsxd rax,⑤
mov [rsp+20h],rax
movsxd rax,⑥
mov [rsp+28h],rax
movsxd rax,n
mov [rsp+30h],rax
call printf

<尾>
```

### 简单版

| 区分点 | ① | ② | ③ | ④ | ⑤ | ⑥ |
| --- | --- | --- | --- | --- | --- | --- |
| (x%y+z)*(x+y) | `(%d%%%d+%d)*(%d+%d)=%d` | `mov eax,x`<br>`cdq`<br>`div y`<br>`mov eax,edx`<br>`add eax,z`<br>`mov ebx,x`<br>`add ebx,y`<br>`mul ebx`<br>`mov n,eax` | `y` | `z` | `x` | `y` |
| (x*y+z)/(x+y) | `(%d*%d+%d)/(%d+%d)=%d` | `mov eax,x`<br>`imul eax,y`<br>`add eax,z`<br>`mov ebx,x`<br>`add ebx,y`<br>`cdq`<br>`idiv ebx`<br>`mov n,eax` | `y` | `z` | `x` | `y` |
| (x*y-z)%(x-y) | `(%d*%d-%d)%%(%d-%d)=%d` | `mov eax,x`<br>`imul eax,y`<br>`sub eax,z`<br>`mov ebx,x`<br>`sub ebx,y`<br>`cdq`<br>`idiv ebx`<br>`mov n,edx` | `y` | `z` | `x` | `y` |
| (x+y)%z*(x-y) | `(%d+%d)%%%d*(%d-%d)=%d` | `mov eax,x`<br>`add eax,y`<br>`mov ecx,z`<br>`cdq`<br>`div ecx`<br>`mov eax,edx`<br>`mov ebx,x`<br>`sub ebx,y`<br>`mul ebx`<br>`mov n,eax` | `y` | `z` | `x` | `y` |
| (x+y)*(x-y)/z | `(%d+%d)*(%d-%d)/%d=%d` | `mov eax,x`<br>`add eax,y`<br>`mov ebx,x`<br>`sub ebx,y`<br>`mul ebx`<br>`mov ecx,z`<br>`cdq`<br>`div ecx`<br>`mov n,eax` | `y` | `x` | `y` | `z` |
| (x+y)*z%(x-y) | `(%d+%d)*%d%%(%d-%d)=%d` | `mov eax,x`<br>`add eax,y`<br>`mov ebx,z`<br>`imul ebx`<br>`mov ecx,x`<br>`sub ecx,y`<br>`cdq`<br>`idiv ecx`<br>`mov n,edx` | `y` | `z` | `x` | `y` |
| (x+y)/z*(x-y) | `(%d+%d)/%d*(%d-%d)=%d` | `mov eax,x`<br>`add eax,y`<br>`cdq`<br>`div z`<br>`mov ebx,x`<br>`sub ebx,y`<br>`mul ebx`<br>`mov n,eax` | `y` | `z` | `x` | `y` |
| (x+z)%(x-y)*z | `(%d+%d)%%(%d-%d)*%d=%d` | `mov eax,x`<br>`add eax,z`<br>`mov ebx,x`<br>`sub ebx,y`<br>`cdq`<br>`div ebx`<br>`mov eax,edx`<br>`mov ebx,z`<br>`imul ebx`<br>`mov n,eax` | `z` | `x` | `y` | `z` |
| (x-y)*(x+y)%z | `(%d-%d)*(%d+%d)%%%d=%d` | `mov eax,x`<br>`sub eax,y`<br>`mov ebx,x`<br>`add ebx,y`<br>`imul ebx`<br>`mov ecx,z`<br>`cdq`<br>`idiv ecx`<br>`mov n,edx` | `y` | `x` | `y` | `z` |
| (x-y)*(x+y)/z | `(%d-%d)*(%d+%d)/%d=%d` | `mov eax,x`<br>`sub eax,y`<br>`mov ebx,x`<br>`add ebx,y`<br>`imul ebx`<br>`mov ecx,z`<br>`cdq`<br>`idiv ecx`<br>`mov n,eax` | `y` | `x` | `y` | `z` |
| (x-y)*x/(x-z) | `(%d-%d)*%d/(%d-%d)=%d` | `mov eax,x`<br>`sub eax,y`<br>`mov ebx,x`<br>`mul ebx`<br>`mov ecx,x`<br>`sub ecx,z`<br>`cdq`<br>`div ecx`<br>`mov n,eax` | `y` | `x` | `x` | `z` |
| (x/y+z)*(x+y) | `(%d/%d+%d)*(%d+%d)=%d` | `mov eax,x`<br>`cdq`<br>`div y`<br>`add eax,z`<br>`mov ebx,x`<br>`add ebx,y`<br>`mul ebx`<br>`mov n,eax` | `y` | `z` | `x` | `y` |

### 解释

- `fi` 固定用 `%d %d %d`；本页整数变量用 `dd`，`%d` 读写 32 位。
- `sub rsp,38h`：printf 的格式串加 6 个值，共 7 个参数；第 5 个起走栈。
- 乘法用 `mul` 或 `imul`；除法/取余先用 `cdq`，再用 `div` 或 `idiv`。商在 `eax`，余数在 `edx`。
- 判题要求 `%I64d` 时按附录「判题技巧」处理。
