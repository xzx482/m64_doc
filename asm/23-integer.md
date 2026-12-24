# 汇编 · 整数运算

## 23 整数运算

**特征**：`键盘输入整数x、y、z的值...`

### 简单版

```asm
<头>
.data
fi db '%d %d %d',0
fo db ①,0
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
③
call printf

<尾>
```

| 区分点 | ① 输出格式串 | ② 计算 | ③ 输出参数 |
| --- | --- | --- | --- |
| (x%y+z)*(x+y) | `'(%d%%%d+%d)*(%d+%d)=%d'` | `mov eax,x`<br>`cdq`<br>`div y`<br>`mov eax,edx`<br>`add eax,z`<br>`mov ebx,x`<br>`add ebx,y`<br>`mul ebx`<br>`mov n,eax` | `mov edx,x`<br>`mov r8d,y`<br>`mov r9d,z`<br>`movsxd rax,x`<br>`mov [rsp+20h],rax`<br>`movsxd rax,y`<br>`mov [rsp+28h],rax`<br>`movsxd rax,n`<br>`mov [rsp+30h],rax` |
| (x*y+z)/(x+y) | `'(%d*%d+%d)/(%d+%d)=%d'` | `mov eax,x`<br>`imul eax,y`<br>`add eax,z`<br>`mov ebx,x`<br>`add ebx,y`<br>`cdq`<br>`idiv ebx`<br>`mov n,eax` | `mov edx,x`<br>`mov r8d,y`<br>`mov r9d,z`<br>`movsxd rax,x`<br>`mov [rsp+20h],rax`<br>`movsxd rax,y`<br>`mov [rsp+28h],rax`<br>`movsxd rax,n`<br>`mov [rsp+30h],rax` |
| (x*y-z)%(x-y) | `'(%d*%d-%d)%%(%d-%d)=%d'` | `mov eax,x`<br>`imul eax,y`<br>`sub eax,z`<br>`mov ebx,x`<br>`sub ebx,y`<br>`cdq`<br>`idiv ebx`<br>`mov n,edx` | `mov edx,x`<br>`mov r8d,y`<br>`mov r9d,z`<br>`movsxd rax,x`<br>`mov [rsp+20h],rax`<br>`movsxd rax,y`<br>`mov [rsp+28h],rax`<br>`movsxd rax,n`<br>`mov [rsp+30h],rax` |
| (x+y)%z*(x-y) | `'(%d+%d)%%%d*(%d-%d)=%d'` | `mov eax,x`<br>`add eax,y`<br>`mov ecx,z`<br>`cdq`<br>`div ecx`<br>`mov eax,edx`<br>`mov ebx,x`<br>`sub ebx,y`<br>`mul ebx`<br>`mov n,eax` | `mov edx,x`<br>`mov r8d,y`<br>`mov r9d,z`<br>`movsxd rax,x`<br>`mov [rsp+20h],rax`<br>`movsxd rax,y`<br>`mov [rsp+28h],rax`<br>`movsxd rax,n`<br>`mov [rsp+30h],rax` |
| (x+y)*(x-y)/z | `'(%d+%d)*(%d-%d)/%d=%d'` | `mov eax,x`<br>`add eax,y`<br>`mov ebx,x`<br>`sub ebx,y`<br>`mul ebx`<br>`mov ecx,z`<br>`cdq`<br>`div ecx`<br>`mov n,eax` | `mov edx,x`<br>`mov r8d,y`<br>`mov r9d,x`<br>`movsxd rax,y`<br>`mov [rsp+20h],rax`<br>`movsxd rax,z`<br>`mov [rsp+28h],rax`<br>`movsxd rax,n`<br>`mov [rsp+30h],rax` |
| (x+y)*z%(x-y) | `'(%d+%d)*%d%%(%d-%d)=%d'` | `mov eax,x`<br>`add eax,y`<br>`mov ebx,z`<br>`imul ebx`<br>`mov ecx,x`<br>`sub ecx,y`<br>`cdq`<br>`idiv ecx`<br>`mov n,edx` | `mov edx,x`<br>`mov r8d,y`<br>`mov r9d,z`<br>`movsxd rax,x`<br>`mov [rsp+20h],rax`<br>`movsxd rax,y`<br>`mov [rsp+28h],rax`<br>`movsxd rax,n`<br>`mov [rsp+30h],rax` |
| (x+y)/z*(x-y) | `'(%d+%d)/%d*(%d-%d)=%d'` | `mov eax,x`<br>`add eax,y`<br>`cdq`<br>`div z`<br>`mov ebx,x`<br>`sub ebx,y`<br>`mul ebx`<br>`mov n,eax` | `mov edx,x`<br>`mov r8d,y`<br>`mov r9d,z`<br>`movsxd rax,x`<br>`mov [rsp+20h],rax`<br>`movsxd rax,y`<br>`mov [rsp+28h],rax`<br>`movsxd rax,n`<br>`mov [rsp+30h],rax` |
| (x+z)%(x-y)*z | `'(%d+%d)%%(%d-%d)*%d=%d'` | `mov eax,x`<br>`add eax,z`<br>`mov ebx,x`<br>`sub ebx,y`<br>`cdq`<br>`div ebx`<br>`mov eax,edx`<br>`mov ebx,z`<br>`imul ebx`<br>`mov n,eax` | `mov edx,x`<br>`mov r8d,z`<br>`mov r9d,x`<br>`movsxd rax,y`<br>`mov [rsp+20h],rax`<br>`movsxd rax,z`<br>`mov [rsp+28h],rax`<br>`movsxd rax,n`<br>`mov [rsp+30h],rax` |
| (x-y)*(x+y)%z | `'(%d-%d)*(%d+%d)%%%d=%d'` | `mov eax,x`<br>`sub eax,y`<br>`mov ebx,x`<br>`add ebx,y`<br>`imul ebx`<br>`mov ecx,z`<br>`cdq`<br>`idiv ecx`<br>`mov n,edx` | `mov edx,x`<br>`mov r8d,y`<br>`mov r9d,x`<br>`movsxd rax,y`<br>`mov [rsp+20h],rax`<br>`movsxd rax,z`<br>`mov [rsp+28h],rax`<br>`movsxd rax,n`<br>`mov [rsp+30h],rax` |
| (x-y)*(x+y)/z | `'(%d-%d)*(%d+%d)/%d=%d'` | `mov eax,x`<br>`sub eax,y`<br>`mov ebx,x`<br>`add ebx,y`<br>`imul ebx`<br>`mov ecx,z`<br>`cdq`<br>`idiv ecx`<br>`mov n,eax` | `mov edx,x`<br>`mov r8d,y`<br>`mov r9d,x`<br>`movsxd rax,y`<br>`mov [rsp+20h],rax`<br>`movsxd rax,z`<br>`mov [rsp+28h],rax`<br>`movsxd rax,n`<br>`mov [rsp+30h],rax` |
| (x-y)*x/(x-z) | `'(%d-%d)*%d/(%d-%d)=%d'` | `mov eax,x`<br>`sub eax,y`<br>`mov ebx,x`<br>`mul ebx`<br>`mov ecx,x`<br>`sub ecx,z`<br>`cdq`<br>`div ecx`<br>`mov n,eax` | `mov edx,x`<br>`mov r8d,y`<br>`mov r9d,x`<br>`movsxd rax,x`<br>`mov [rsp+20h],rax`<br>`movsxd rax,z`<br>`mov [rsp+28h],rax`<br>`movsxd rax,n`<br>`mov [rsp+30h],rax` |
| (x/y+z)*(x+y) | `'(%d/%d+%d)*(%d+%d)=%d'` | `mov eax,x`<br>`cdq`<br>`div y`<br>`add eax,z`<br>`mov ebx,x`<br>`add ebx,y`<br>`mul ebx`<br>`mov n,eax` | `mov edx,x`<br>`mov r8d,y`<br>`mov r9d,z`<br>`movsxd rax,x`<br>`mov [rsp+20h],rax`<br>`movsxd rax,y`<br>`mov [rsp+28h],rax`<br>`movsxd rax,n`<br>`mov [rsp+30h],rax` |

① 是输出格式串；② 是计算代码，末尾已把结果存入 `n`；③ 是 printf 的全部参数，含第 5 个起的栈参数。

### 解释

- `fi` 用 `%d %d %d`；原答案有一题写 `%d%d%d`，两者等价。
- 本页整数变量用 `dd`，`%d` 读写 32 位。
- `sub rsp,38h`：printf 的格式串加 6 个值，共 7 个参数；第 5 个起走栈，所以用 `38h`。
- 乘法用 `mul` 或 `imul`；除法/取余先用 `cdq`，再用 `div` 或 `idiv`。商在 `eax`，余数在 `edx`：要 `/` 就 `mov n,eax`，要 `%` 就 `mov n,edx`；表中有些题先 `mov eax,edx` 再继续乘除。
- 输出的 6 个值按 `fo` 中 `%d` 的顺序排：前 3 个放 `edx/r8d/r9d`，后 3 个用 `movsxd rax,变量` + `[rsp+20h]/[rsp+28h]/[rsp+30h]`。传的是原变量和结果 `n`，不是中间值。
- 判题要求 `%I64d` 时按附录「判题技巧」处理。
