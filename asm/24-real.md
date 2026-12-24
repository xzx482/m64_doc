# 汇编 · 实数运算

## 24 实数运算

**特征**：`键盘输入实数{三个字母}的值...`

### 简单版

```asm
<头>
.data
fi db '%lf %lf %lf',0
fo db ①,0
x dq 0
y dq 0
z dq 0
n dq 0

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
| (a**2+b)/(b+c) | `'(%g^2+%g)/(%g+%g)=%g'` | `movsd xmm0,x`<br>`mulsd xmm0,x`<br>`addsd xmm0,y`<br>`movsd xmm1,y`<br>`addsd xmm1,z`<br>`divsd xmm0,xmm1`<br>`movsd n,xmm0` | `mov rdx,x`<br>`mov r8,y`<br>`mov r9,y`<br>`mov rax,z`<br>`mov [rsp+20h],rax`<br>`mov rax,n`<br>`mov [rsp+28h],rax` |
| (a-b2)/(a-c) | `'(%g-%g^2)/(%g-%g)=%g'` | `movsd xmm1,y`<br>`mulsd xmm1,y`<br>`movsd xmm0,x`<br>`subsd xmm0,xmm1`<br>`movsd xmm1,x`<br>`subsd xmm1,z`<br>`divsd xmm0,xmm1`<br>`movsd n,xmm0` | `mov rdx,x`<br>`mov r8,y`<br>`mov r9,x`<br>`mov rax,z`<br>`mov [rsp+20h],rax`<br>`mov rax,n`<br>`mov [rsp+28h],rax` |
| (a-c)2/(a+b) | `'(%g-%g)^2/(%g+%g)=%.1f'` | `movsd xmm0,x`<br>`subsd xmm0,z`<br>`mulsd xmm0,xmm0`<br>`movsd xmm1,x`<br>`addsd xmm1,y`<br>`divsd xmm0,xmm1`<br>`movsd n,xmm0` | `mov rdx,x`<br>`mov r8,z`<br>`mov r9,x`<br>`mov rax,y`<br>`mov [rsp+20h],rax`<br>`mov rax,n`<br>`mov [rsp+28h],rax` |
| (u+v)/(u+w)2 | `'(%g+%g)/(%g+%g)^2=%g'` | `movsd xmm0,x`<br>`addsd xmm0,y`<br>`movsd xmm1,x`<br>`addsd xmm1,z`<br>`mulsd xmm1,xmm1`<br>`divsd xmm0,xmm1`<br>`movsd n,xmm0` | `mov rdx,x`<br>`mov r8,y`<br>`mov r9,x`<br>`mov rax,z`<br>`mov [rsp+20h],rax`<br>`mov rax,n`<br>`mov [rsp+28h],rax` |
| (u+v)2/(v-w) | `'(%g+%g)^2/(%g-%g)=%g'` | `movsd xmm0,x`<br>`addsd xmm0,y`<br>`mulsd xmm0,xmm0`<br>`movsd xmm1,y`<br>`subsd xmm1,z`<br>`divsd xmm0,xmm1`<br>`movsd n,xmm0` | `mov rdx,x`<br>`mov r8,y`<br>`mov r9,y`<br>`mov rax,z`<br>`mov [rsp+20h],rax`<br>`mov rax,n`<br>`mov [rsp+28h],rax` |
| (u-v)/(v2-w) | `'(%g-%g)/(%g^2-%g)=%g'` | `movsd xmm0,x`<br>`subsd xmm0,y`<br>`movsd xmm1,y`<br>`mulsd xmm1,y`<br>`subsd xmm1,z`<br>`divsd xmm0,xmm1`<br>`movsd n,xmm0` | `mov rdx,x`<br>`mov r8,y`<br>`mov r9,y`<br>`mov rax,z`<br>`mov [rsp+20h],rax`<br>`mov rax,n`<br>`mov [rsp+28h],rax` |
| (x*y-z)/(x-y) | `'(%g*%g-%g)/(%g-%g)=%g'` | `movsd xmm0,x`<br>`mulsd xmm0,y`<br>`subsd xmm0,z`<br>`movsd xmm1,x`<br>`subsd xmm1,y`<br>`divsd xmm0,xmm1`<br>`movsd n,xmm0` | `mov rdx,x`<br>`mov r8,y`<br>`mov r9,z`<br>`mov rax,x`<br>`mov [rsp+20h],rax`<br>`mov rax,y`<br>`mov [rsp+28h],rax`<br>`mov rax,n`<br>`mov [rsp+30h],rax` |
| (x+y)/(x-y)*z | `'(%g+%g)/(%g-%g)*%g=%.2f'` | `movsd xmm0,x`<br>`addsd xmm0,y`<br>`movsd xmm1,x`<br>`subsd xmm1,y`<br>`divsd xmm0,xmm1`<br>`mulsd xmm0,z`<br>`movsd n,xmm0` | `mov rdx,x`<br>`mov r8,y`<br>`mov r9,x`<br>`mov rax,y`<br>`mov [rsp+20h],rax`<br>`mov rax,z`<br>`mov [rsp+28h],rax`<br>`mov rax,n`<br>`mov [rsp+30h],rax` |
| (x+y)/z*(x-y) | `'(%g+%g)/%g*(%g-%g)=%g'` | `movsd xmm0,x`<br>`addsd xmm0,y`<br>`divsd xmm0,z`<br>`movsd xmm1,x`<br>`subsd xmm1,y`<br>`mulsd xmm0,xmm1`<br>`movsd n,xmm0` | `mov rdx,x`<br>`mov r8,y`<br>`mov r9,z`<br>`mov rax,x`<br>`mov [rsp+20h],rax`<br>`mov rax,y`<br>`mov [rsp+28h],rax`<br>`mov rax,n`<br>`mov [rsp+30h],rax` |
| (x-y)*(x+y)/z | `'(%g-%g)*(%g+%g)/%g=%g'` | `movsd xmm0,x`<br>`subsd xmm0,y`<br>`movsd xmm1,x`<br>`addsd xmm1,y`<br>`mulsd xmm0,xmm1`<br>`divsd xmm0,z`<br>`movsd n,xmm0` | `mov rdx,x`<br>`mov r8,y`<br>`mov r9,x`<br>`mov rax,y`<br>`mov [rsp+20h],rax`<br>`mov rax,z`<br>`mov [rsp+28h],rax`<br>`mov rax,n`<br>`mov [rsp+30h],rax` |
| (x-y)*z/(x+z) | `'(%g-%g)*%g/(%g+%g)=%.1f'` | `movsd xmm0,x`<br>`subsd xmm0,y`<br>`mulsd xmm0,z`<br>`movsd xmm1,x`<br>`addsd xmm1,z`<br>`divsd xmm0,xmm1`<br>`movsd n,xmm0` | `mov rdx,x`<br>`mov r8,y`<br>`mov r9,z`<br>`mov rax,x`<br>`mov [rsp+20h],rax`<br>`mov rax,z`<br>`mov [rsp+28h],rax`<br>`mov rax,n`<br>`mov [rsp+30h],rax` |
| (x/y-z)*(x-y) | `'(%g/%g-%g)*(%g-%g)=%g'` | `movsd xmm0,x`<br>`divsd xmm0,y`<br>`subsd xmm0,z`<br>`movsd xmm1,x`<br>`subsd xmm1,y`<br>`mulsd xmm0,xmm1`<br>`movsd n,xmm0` | `mov rdx,x`<br>`mov r8,y`<br>`mov r9,z`<br>`mov rax,x`<br>`mov [rsp+20h],rax`<br>`mov rax,y`<br>`mov [rsp+28h],rax`<br>`mov rax,n`<br>`mov [rsp+30h],rax` |

① 是输出格式串；② 是 SSE 计算代码，末尾已把结果存入 `n`；③ 是 printf 的全部参数。

### 解释

- 实数变量用 `dq`，`%lf` 读，`%g` 输出时写 `%g`，要固定小数就写 `%.1f`/`%.2f`。
- 用 SSE 指令：`movsd`、`addsd`、`subsd`、`mulsd`、`divsd`；除数放 `xmm1`。平方 `a2` 表示 `a*a`，用 `movsd xmm1,a` + `mulsd xmm1,a`，或直接 `mulsd xmm0,xmm0`。
- `sub rsp,38h`：输出是 5 个或 6 个值；5 个值时只用到 `[rsp+20h]`、`[rsp+28h]`，6 个值时再加 `[rsp+30h]`。
- 题面写 a、b、c 或 u、v、w 时，按位置对应模板的 x、y、z；表中已经换成了 x、y、z。
- 输出参数顺序按 `fo` 里 `%g`/`%.1f`/`%.2f` 的先后排；③ 已给出完整代码，传的是原变量和结果 `n`。
