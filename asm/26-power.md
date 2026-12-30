# 汇编 · 幂运算

## 26 幂运算

**特征**：`键盘输入实数a和实数x的值...`

### 代码

```asm
<头>
.data
fi db "%lf %lf",0
fo db "%g*2^%g=%.2lf",10,0
a dq 0
x dq 0
r dq 0

.code
main proc
sub rsp,28h

lea rcx,fi
lea rdx,a
lea r8,x
call scanf

fld x
fst st(1)
frndint
fxch st(1)
fsub st(0),st(1)
f2xm1
fld1
faddp st(1),st(0)
fscale
fstp st(1)
fmul a
fstp r

lea rcx,fo
mov rdx,a
mov r8,x
mov r9,r
call printf

<尾>
```

### 注

`2**x` 拆成整数部分和小数部分：先复制一份 x，用 `frndint` 取整数部分；`f2xm1` 只能算 `2^小数-1`，小数在 (-1,1)，所以先 `fld1`、`faddp` 补 1，再用 `fscale` 乘回整数部分的 2 次幂。最后的 `fstp st(1)` 弹出多余的一层。
