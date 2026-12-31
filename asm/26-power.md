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
frndint
fld x
fsub st(0),st(1)
f2xm1
fld1
faddp st(1),st(0)
fscale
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

`2**x` 拆成整数和小数部分：`frndint` 取整数，再 `fld x` 减它得到小数；`f2xm1` 只能算 `2^小数-1`（小数在 (-1,1)），用 `fld1`、`faddp` 补 1，`fscale` 再乘回 2 的整数次幂。最后栈里剩下的整数部分在程序退出时不用清理。
