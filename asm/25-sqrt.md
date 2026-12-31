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
xs dq 0
xc dq 0
xa dq 0
xsa dq 0
xca dq 0

.code
main proc
sub rsp,28h

lea rcx,fi
lea rdx,x
call scanf

fld x
fsin
fst xs
fabs
fstp xsa

fld x
fcos
fst xc
fabs
fstp xca

fld x
fabs
fstp xa

②
fdiv
fsqrt
③
fstp r

lea rcx,fo
mov rdx,r
call printf

<尾>
```

### 简单版

| 区分点 | ① | ② | ③ |
| --- | --- | --- | --- |
| (3+cx) / (2+sx) + x | `4` | `fld c3f`<br>`fadd xc`<br>`fld c2f`<br>`fadd xs` | `fadd x` |
| (3+cx) / sx - x | `4` | `fld c3f`<br>`fadd xc`<br>`fld xs` | `fsub x` |
| (3+sx) / (2+cx) + x | `4` | `fld c3f`<br>`fadd xs`<br>`fld c2f`<br>`fadd xc` | `fadd x` |
| (3+sx) / cx - x | `4` | `fld c3f`<br>`fadd xs`<br>`fld xc` | `fsub x` |
| (3-a(cx)) / (2-sx) + a(x) | `4` | `fld c3f`<br>`fsub xca`<br>`fld c2f`<br>`fsub xs` | `fadd xa` |
| (3-a(sx)) / (2-cx) + a(x) | `4` | `fld c3f`<br>`fsub xsa`<br>`fld c2f`<br>`fsub xc` | `fadd xa` |
| (3-cx) / a(sx) - a(x) | `4` | `fld c3f`<br>`fsub xc`<br>`fld xsa` | `fsub xa` |
| (3-sx) / a(cx) - a(x) | `4` | `fld c3f`<br>`fsub xs`<br>`fld xca` | `fsub xa` |
| a(cx) / (2-sx) + a(x) | `4` | `fld xca`<br>`fld c2f`<br>`fsub xs` | `fadd xa` |
| a(sx) / (2-cx) + a(x) | `4` | `fld xsa`<br>`fld c2f`<br>`fsub xc` | `fadd xa` |
| cx / (2+sx) + x**2 | `4` | `fld xc`<br>`fld c2f`<br>`fadd xs` | `fld x`<br>`fmul x`<br>`fadd` |
| sx / (2+cx) - x**2 | `4` | `fld xs`<br>`fld c2f`<br>`fadd xc` | `fld x`<br>`fmul x`<br>`fsub` |
| sx / (2-cx) | `2` | `fld xs`<br>`fld c2f`<br>`fsub xc` | — |

### 描述版

①：结果保留的小数位数，填 4 或 2。

②：根号内的分子、分母。

③：根号外加减的项，没有就留空。

模板已算出这些变量，② ③可直接使用：
- `xs`：sinx
- `xc`：cosx
- `xa`：|x|
- `xsa`：|sinx|
- `xca`：|cosx|

指令见附录 [x87浮点运算指令说明](/appendix/instructions#x87浮点运算指令说明)。

### 注

符号简写见 [常见片段](/asm/common)。变量名按 x→sin/cos→abs 的顺序加后缀（如 `xsa`=|sinx|）。
