# 汇编 · 整数运算

## 23 整数运算

**特征**：`键盘输入整数x、y、z的值...`

### 模板

```asm
<头>
.data
fi db '%d %d %d',0
fo db '①=%d',0
ff db '%I64d',0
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
| (x%y+z)*(x+y) | `(%d%%%d+%d)*(%d+%d)` | `mov eax,x`<br>`cdq`<br>`div y`<br>`mov eax,edx`<br>`add eax,z`<br>`mov ebx,x`<br>`add ebx,y`<br>`mul ebx`<br>`mov n,eax` | `y` | `z` | `x` | `y` |
| (x*y+z)/(x+y) | `(%d*%d+%d)/(%d+%d)` | `mov eax,x`<br>`imul eax,y`<br>`add eax,z`<br>`mov ebx,x`<br>`add ebx,y`<br>`cdq`<br>`idiv ebx`<br>`mov n,eax` | `y` | `z` | `x` | `y` |
| (x*y-z)%(x-y) | `(%d*%d-%d)%%(%d-%d)` | `mov eax,x`<br>`imul eax,y`<br>`sub eax,z`<br>`mov ebx,x`<br>`sub ebx,y`<br>`cdq`<br>`idiv ebx`<br>`mov n,edx` | `y` | `z` | `x` | `y` |
| (x+y)%z*(x-y) | `(%d+%d)%%%d*(%d-%d)` | `mov eax,x`<br>`add eax,y`<br>`mov ecx,z`<br>`cdq`<br>`div ecx`<br>`mov eax,edx`<br>`mov ebx,x`<br>`sub ebx,y`<br>`mul ebx`<br>`mov n,eax` | `y` | `z` | `x` | `y` |
| (x+y)*(x-y)/z | `(%d+%d)*(%d-%d)/%d` | `mov eax,x`<br>`add eax,y`<br>`mov ebx,x`<br>`sub ebx,y`<br>`mul ebx`<br>`mov ecx,z`<br>`cdq`<br>`div ecx`<br>`mov n,eax` | `y` | `x` | `y` | `z` |
| (x+y)*z%(x-y) | `(%d+%d)*%d%%(%d-%d)` | `mov eax,x`<br>`add eax,y`<br>`mov ebx,z`<br>`imul ebx`<br>`mov ecx,x`<br>`sub ecx,y`<br>`cdq`<br>`idiv ecx`<br>`mov n,edx` | `y` | `z` | `x` | `y` |
| (x+y)/z*(x-y) | `(%d+%d)/%d*(%d-%d)` | `mov eax,x`<br>`add eax,y`<br>`cdq`<br>`div z`<br>`mov ebx,x`<br>`sub ebx,y`<br>`mul ebx`<br>`mov n,eax` | `y` | `z` | `x` | `y` |
| (x+z)%(x-y)*z | `(%d+%d)%%(%d-%d)*%d` | `mov eax,x`<br>`add eax,z`<br>`mov ebx,x`<br>`sub ebx,y`<br>`cdq`<br>`div ebx`<br>`mov eax,edx`<br>`mov ebx,z`<br>`imul ebx`<br>`mov n,eax` | `z` | `x` | `y` | `z` |
| (x-y)*(x+y)%z | `(%d-%d)*(%d+%d)%%%d` | `mov eax,x`<br>`sub eax,y`<br>`mov ebx,x`<br>`add ebx,y`<br>`imul ebx`<br>`mov ecx,z`<br>`cdq`<br>`idiv ecx`<br>`mov n,edx` | `y` | `x` | `y` | `z` |
| (x-y)*(x+y)/z | `(%d-%d)*(%d+%d)/%d` | `mov eax,x`<br>`sub eax,y`<br>`mov ebx,x`<br>`add ebx,y`<br>`imul ebx`<br>`mov ecx,z`<br>`cdq`<br>`idiv ecx`<br>`mov n,eax` | `y` | `x` | `y` | `z` |
| (x-y)*x/(x-z) | `(%d-%d)*%d/(%d-%d)` | `mov eax,x`<br>`sub eax,y`<br>`mov ebx,x`<br>`mul ebx`<br>`mov ecx,x`<br>`sub ecx,z`<br>`cdq`<br>`div ecx`<br>`mov n,eax` | `y` | `x` | `x` | `z` |
| (x/y+z)*(x+y) | `(%d/%d+%d)*(%d+%d)` | `mov eax,x`<br>`cdq`<br>`div y`<br>`add eax,z`<br>`mov ebx,x`<br>`add ebx,y`<br>`mul ebx`<br>`mov n,eax` | `y` | `z` | `x` | `y` |

### 描述版

①：等式左边写成格式串。数字换成 `%d`，题目里的 `%` 要写成 `%%`。末尾的 `=%d` 已固定在模板。

②：按题目的表达式写计算，结果放入 `n`。指令见附录 [整数运算指令说明](/appendix/instructions#整数运算指令说明)。

③-⑥：对应 ① 中第 2 到第 5 个 `%d`，填 `x`/`y`/`z`，重复就重复写。

第 1 个固定 `x`、第 6 个固定 `n`（都在模板里）。

### 注

模板已经加了 `ff db '%I64d',0`，它只给判题检查用，不参与输出。
