# 汇编 · 根号三角除

## 25 根号三角除

**特征**：`键盘输入实数x的值...`

### 模板

```asm
<头>
.data
fi db "%lf",0
fo db '%.①lf',0
x dq 0
r dq 0
c2f dq 2.0
c3f dq 3.0

.code
main proc
sub rsp,28h

lea rcx,fi
lea rdx,x
call scanf

②
fstp r

lea rcx,fo
mov rdx,r
call printf

<尾>
```

### 简单版

| 区分点 | ① | ② |
| --- | --- | --- |
| (3+cx) / (2+sx) + x | `4` | `fld c3f`<br>`fld x`<br>`fcos`<br>`fadd`<br>`fld c2f`<br>`fld x`<br>`fsin`<br>`fadd`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fadd` |
| (3+cx) / sx - x | `4` | `fld c3f`<br>`fld x`<br>`fcos`<br>`fadd`<br>`fld x`<br>`fsin`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fsub` |
| (3+sx) / (2+cx) + x | `4` | `fld c3f`<br>`fld x`<br>`fsin`<br>`fadd`<br>`fld c2f`<br>`fld x`<br>`fcos`<br>`fadd`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fadd` |
| (3+sx) / cx - x | `4` | `fld c3f`<br>`fld x`<br>`fsin`<br>`fadd`<br>`fld x`<br>`fcos`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fsub` |
| (3-a(cx)) / (2-sx) + a(x) | `4` | `fld c3f`<br>`fld x`<br>`fcos`<br>`fabs`<br>`fsub`<br>`fld c2f`<br>`fld x`<br>`fsin`<br>`fsub`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fabs`<br>`fadd` |
| (3-a(sx)) / (2-cx) + a(x) | `4` | `fld c3f`<br>`fld x`<br>`fsin`<br>`fabs`<br>`fsub`<br>`fld c2f`<br>`fld x`<br>`fcos`<br>`fsub`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fabs`<br>`fadd` |
| (3-cx) / a(sx) - a(x) | `4` | `fld c3f`<br>`fld x`<br>`fcos`<br>`fsub`<br>`fld x`<br>`fsin`<br>`fabs`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fabs`<br>`fsub` |
| (3-sx) / a(cx) - a(x) | `4` | `fld c3f`<br>`fld x`<br>`fsin`<br>`fsub`<br>`fld x`<br>`fcos`<br>`fabs`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fabs`<br>`fsub` |
| a(cx) / (2-sx) + a(x) | `4` | `fld x`<br>`fcos`<br>`fabs`<br>`fld c2f`<br>`fld x`<br>`fsin`<br>`fsub`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fabs`<br>`fadd` |
| a(sx) / (2-cx) + a(x) | `4` | `fld x`<br>`fsin`<br>`fabs`<br>`fld c2f`<br>`fld x`<br>`fcos`<br>`fsub`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fabs`<br>`fadd` |
| cx / (2+sx) + x**2 | `4` | `fld x`<br>`fcos`<br>`fld c2f`<br>`fld x`<br>`fsin`<br>`fadd`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fld x`<br>`fmul`<br>`fadd` |
| sx / (2+cx) - x**2 | `4` | `fld x`<br>`fsin`<br>`fld c2f`<br>`fld x`<br>`fcos`<br>`fadd`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fld x`<br>`fmul`<br>`fsub` |
| sx / (2-cx) | `2` | `fld x`<br>`fsin`<br>`fld c2f`<br>`fld x`<br>`fcos`<br>`fsub`<br>`fdiv`<br>`fsqrt` |

### 描述版

①：结果保留的小数位数，填 4 或 2。

②：按题面的根号/三角函数式写 x87 代码；结果留在栈顶，模板统一 `fstp r`。指令见附录 [x87浮点运算指令说明](/appendix/instructions#x87浮点运算指令说明)。

### 注

表中 `sx` = sin x，`cx` = cos x，`a(...)` = 绝对值，`x**2` = x*x；表达式对应题面的根号式，根号范围看 ② 中 `fsqrt` 的位置。
