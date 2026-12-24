# 汇编 · 根号三角除

## 25 根号三角除

**特征**：`键盘输入实数x的值...`

### 简单版

```asm
<头>
.data
fi db "%lf",0
fo db ①,0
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

lea rcx,fo
mov rdx,r
call printf

<尾>
```

| 区分点 | ① 输出格式串 | ② 计算 |
| --- | --- | --- |
| (3+cx) / (2+sx) + x | `"%.4lf",10` | `fld c3f`<br>`fld x`<br>`fcos`<br>`fadd`<br>`fld c2f`<br>`fld x`<br>`fsin`<br>`fadd`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fadd`<br>`fstp r` |
| (3+cx) / sx - x | `"%.4lf",10` | `fld c3f`<br>`fld x`<br>`fcos`<br>`fadd`<br>`fld x`<br>`fsin`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fsub`<br>`fstp r` |
| (3+sx) / (2+cx) + x | `"%.4lf",10` | `fld c3f`<br>`fld x`<br>`fsin`<br>`fadd`<br>`fld c2f`<br>`fld x`<br>`fcos`<br>`fadd`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fadd`<br>`fstp r` |
| (3+sx) / cx - x | `"%.4lf",10` | `fld c3f`<br>`fld x`<br>`fsin`<br>`fadd`<br>`fld x`<br>`fcos`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fsub`<br>`fstp r` |
| (3-a(cx)) / (2-sx) + a(x) | `"%.4lf",10` | `fld c3f`<br>`fld x`<br>`fcos`<br>`fabs`<br>`fsub`<br>`fld c2f`<br>`fld x`<br>`fsin`<br>`fsub`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fabs`<br>`fadd`<br>`fstp r` |
| (3-a(sx)) / (2-cx) + a(x) | `"%.4lf",10` | `fld c3f`<br>`fld x`<br>`fsin`<br>`fabs`<br>`fsub`<br>`fld c2f`<br>`fld x`<br>`fcos`<br>`fsub`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fabs`<br>`fadd`<br>`fstp r` |
| (3-cx) / a(sx) - a(x) | `"%.4lf",10` | `fld c3f`<br>`fld x`<br>`fcos`<br>`fsub`<br>`fld x`<br>`fsin`<br>`fabs`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fabs`<br>`fsub`<br>`fstp r` |
| (3-sx) / a(cx) - a(x) | `"%.4lf",10` | `fld c3f`<br>`fld x`<br>`fsin`<br>`fsub`<br>`fld x`<br>`fcos`<br>`fabs`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fabs`<br>`fsub`<br>`fstp r` |
| a(cx) / (2-sx) + a(x) | `"%.4lf",10` | `fld x`<br>`fcos`<br>`fabs`<br>`fld c2f`<br>`fld x`<br>`fsin`<br>`fsub`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fabs`<br>`fadd`<br>`fstp r` |
| a(sx) / (2-cx) + a(x) | `"%.4lf",10` | `fld x`<br>`fsin`<br>`fabs`<br>`fld c2f`<br>`fld x`<br>`fcos`<br>`fsub`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fabs`<br>`fadd`<br>`fstp r` |
| cx / (2+sx) + x**2 | `"%.4lf",10` | `fld x`<br>`fcos`<br>`fld c2f`<br>`fld x`<br>`fsin`<br>`fadd`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fld x`<br>`fmul`<br>`fadd`<br>`fstp r` |
| sx / (2+cx) - x**2 | `"%.4lf",10` | `fld x`<br>`fsin`<br>`fld c2f`<br>`fld x`<br>`fcos`<br>`fadd`<br>`fdiv`<br>`fsqrt`<br>`fld x`<br>`fld x`<br>`fmul`<br>`fsub`<br>`fstp r` |
| sx / (2-cx) | `"%.2lf",10` | `fld x`<br>`fsin`<br>`fld c2f`<br>`fld x`<br>`fcos`<br>`fsub`<br>`fdiv`<br>`fsqrt`<br>`fstp r` |

① 是 `fo` 的格式串；② 是 x87 计算代码，已包含 `fsqrt` 和最后的 `fstp r`。

### 解释

- 记号：`sx` = sin x，`cx` = cos x，`a(...)` = 绝对值 `fabs`，`x**2` = x*x。表中表达式对应题面的根号式，具体根号范围以 ② 中的 `fsqrt` 位置为准。
- x87 从左往右压栈：`fld A` 后跟运算指令，最后的 `fdiv`/`fsqrt`/`fadd`/`fsub` 合并。`fsub`/`fdiv` 的方向是“先压的被减/被除”。
- 常用指令：`fld`、`fsin`、`fcos`、`fabs`、`fsqrt`、`fadd`、`fsub`、`fmul`、`fdiv`。常数统一用 `c2f dq 2.0`、`c3f dq 3.0`。
- 输出：`"%.4lf",10` 或 `"%.2lf",10`；`,10` 是换行。`sub rsp,28h` 够用。
- `x`、`r` 用 `dq`；计算完由 ② 末尾的 `fstp r` 存入结果。
