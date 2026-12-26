# 汇编 · 实数运算

## 24 实数运算

**特征**：`键盘输入实数{三个字母}的值...`

### 模板

```asm
<头>
.data
fi db '%lf %lf %lf',0
fo db '①',0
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
movsd n,xmm0

lea rcx,fo
mov rdx,x
mov r8,③
mov r9,④

mov rax,⑤
mov [rsp+20h],rax
mov rax,⑥
mov [rsp+28h],rax
mov rax,n
mov [rsp+30h],rax
call printf

<尾>
```

### 简单版

| 区分点 | ① | ② | ③ | ④ | ⑤ | ⑥ |
| --- | --- | --- | --- | --- | --- | --- |
| (a**2+b)/(b+c) | `(%g^2+%g)/(%g+%g)=%g` | `movsd xmm0,x`<br>`mulsd xmm0,x`<br>`addsd xmm0,y`<br>`movsd xmm1,y`<br>`addsd xmm1,z`<br>`divsd xmm0,xmm1` | `y` | `y` | `z` | `n` |
| (a-b2)/(a-c) | `(%g-%g^2)/(%g-%g)=%g` | `movsd xmm1,y`<br>`mulsd xmm1,y`<br>`movsd xmm0,x`<br>`subsd xmm0,xmm1`<br>`movsd xmm1,x`<br>`subsd xmm1,z`<br>`divsd xmm0,xmm1` | `y` | `x` | `z` | `n` |
| (a-c)2/(a+b) | `(%g-%g)^2/(%g+%g)=%.1f` | `movsd xmm0,x`<br>`subsd xmm0,z`<br>`mulsd xmm0,xmm0`<br>`movsd xmm1,x`<br>`addsd xmm1,y`<br>`divsd xmm0,xmm1` | `z` | `x` | `y` | `n` |
| (u+v)/(u+w)2 | `(%g+%g)/(%g+%g)^2=%g` | `movsd xmm0,x`<br>`addsd xmm0,y`<br>`movsd xmm1,x`<br>`addsd xmm1,z`<br>`mulsd xmm1,xmm1`<br>`divsd xmm0,xmm1` | `y` | `x` | `z` | `n` |
| (u+v)2/(v-w) | `(%g+%g)^2/(%g-%g)=%g` | `movsd xmm0,x`<br>`addsd xmm0,y`<br>`mulsd xmm0,xmm0`<br>`movsd xmm1,y`<br>`subsd xmm1,z`<br>`divsd xmm0,xmm1` | `y` | `y` | `z` | `n` |
| (u-v)/(v2-w) | `(%g-%g)/(%g^2-%g)=%g` | `movsd xmm0,x`<br>`subsd xmm0,y`<br>`movsd xmm1,y`<br>`mulsd xmm1,y`<br>`subsd xmm1,z`<br>`divsd xmm0,xmm1` | `y` | `y` | `z` | `n` |
| (x*y-z)/(x-y) | `(%g*%g-%g)/(%g-%g)=%g` | `movsd xmm0,x`<br>`mulsd xmm0,y`<br>`subsd xmm0,z`<br>`movsd xmm1,x`<br>`subsd xmm1,y`<br>`divsd xmm0,xmm1` | `y` | `z` | `x` | `y` |
| (x+y)/(x-y)*z | `(%g+%g)/(%g-%g)*%g=%.2f` | `movsd xmm0,x`<br>`addsd xmm0,y`<br>`movsd xmm1,x`<br>`subsd xmm1,y`<br>`divsd xmm0,xmm1`<br>`mulsd xmm0,z` | `y` | `x` | `y` | `z` |
| (x+y)/z*(x-y) | `(%g+%g)/%g*(%g-%g)=%g` | `movsd xmm0,x`<br>`addsd xmm0,y`<br>`divsd xmm0,z`<br>`movsd xmm1,x`<br>`subsd xmm1,y`<br>`mulsd xmm0,xmm1` | `y` | `z` | `x` | `y` |
| (x-y)*(x+y)/z | `(%g-%g)*(%g+%g)/%g=%g` | `movsd xmm0,x`<br>`subsd xmm0,y`<br>`movsd xmm1,x`<br>`addsd xmm1,y`<br>`mulsd xmm0,xmm1`<br>`divsd xmm0,z` | `y` | `x` | `y` | `z` |
| (x-y)*z/(x+z) | `(%g-%g)*%g/(%g+%g)=%.1f` | `movsd xmm0,x`<br>`subsd xmm0,y`<br>`mulsd xmm0,z`<br>`movsd xmm1,x`<br>`addsd xmm1,z`<br>`divsd xmm0,xmm1` | `y` | `z` | `x` | `z` |
| (x/y-z)*(x-y) | `(%g/%g-%g)*(%g-%g)=%g` | `movsd xmm0,x`<br>`divsd xmm0,y`<br>`subsd xmm0,z`<br>`movsd xmm1,x`<br>`subsd xmm1,y`<br>`mulsd xmm0,xmm1` | `y` | `z` | `x` | `y` |

### 解释

- 实数变量用 `dq`，`%lf` 读，输出格式见附录 `表 格式字符`；`%g` 不显示多余的 0，`%.1f`/`%.2f` 固定小数位。
- 用 SSE 指令：`movsd`、`addsd`、`subsd`、`mulsd`、`divsd`；除数放 `xmm1`。平方 `a2` 表示 `a*a`，可用 `movsd xmm1,a` + `mulsd xmm1,a`，或直接 `mulsd xmm0,xmm0`。
- `sub rsp,38h`：输出是 5 个或 6 个值；5 个值时多传的最后一个 `n` 不会影响运行，所以模板固定传 `n`。
- 题面写 a、b、c 或 u、v、w 时，按位置对应模板的 x、y、z；表中已经换成了 x、y、z。
