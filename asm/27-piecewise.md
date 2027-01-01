# 汇编 · 分段函数

## 27 分段函数

**特征**：`编程完成下面计算公式...`

### 模板

```asm
<头>
.data
fi db '%lf',0
fo db '%.①lf',0
x dq ?
y dq ?

nc1 dq ②
nc2 dq ③
n1 dq 1.0
n2 dq 2.0
n3 dq 3.0
n4 dq 4.0
n5 dq 5.0
n10 dq 10.0

.code
main proc
sub rsp,28h

lea rcx,fi
lea rdx,x
call scanf

movsd xmm0,x
comisd xmm0,nc1
④ lba
comisd xmm0,nc2
⑤ lbb

⑥
jmp lbo

lbb:
⑦
jmp lbo

lba:
⑧

lbo:
fstp y
lea rcx,fo
mov rdx,y
call printf

<尾>
```

### 简单版

| 区分点 | ① | ② | ③ | ④ | ⑤ | ⑥ | ⑦ | ⑧ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| c(1+x), 2^x-1, 4sx | `4` | `-1.0` | `1.0` | `jbe` | `jb` | `fld x`<br>`fsin`<br>`fmul n4` | `fld x`<br>`f2xm1` | `fld n1`<br>`fadd x`<br>`fcos` |
| c(1+x), s2x, 3-x | `2` | `-1.0` | `1.0` | `jbe` | `jb` | `fld n3`<br>`fsub x` | `fld x`<br>`fmul n2`<br>`fsin` | `fld n1`<br>`fadd x`<br>`fcos` |
| c(1-x), s(x/2), 3*x | `2` | `-1.0` | `1.0` | `jb` | `jb` | `fld x`<br>`fmul n3` | `fld x`<br>`fdiv n2`<br>`fsin` | `fld n1`<br>`fsub x`<br>`fcos` |
| c(2+x), s2x, 3*log2(x) | `4` | `-2.0` | `2.0` | `jbe` | `jb` | `fld n3`<br>`fld x`<br>`fyl2x` | `fld x`<br>`fmul n2`<br>`fsin` | `fld n2`<br>`fadd x`<br>`fcos` |
| c(2-x), s2x, 5*log2(x+1) | `4` | `-1.0` | `2.5` | `jbe` | `jb` | `fld n5`<br>`fld x`<br>`fadd n1`<br>`fyl2x` | `fld x`<br>`fmul n2`<br>`fsin` | `fld n2`<br>`fsub x`<br>`fcos` |
| c(3+x), s(2-x), sx+cx | `2` | `-3.0` | `2.0` | `jbe` | `jb` | `fld x`<br>`fsincos`<br>`fadd` | `fld n2`<br>`fsub x`<br>`fsin` | `fld n3`<br>`fadd x`<br>`fcos` |
| c(x/3), 2s(3x), lg(x) | `4` | `2.0` | `6.0` | `jbe` | `jb` | `fldlg2`<br>`fld x`<br>`fyl2x` | `fld x`<br>`fmul n3`<br>`fsin`<br>`fmul n2` | `fld x`<br>`fdiv n3`<br>`fcos` |
| c4x, s(2-x)*sx, sx/c(1+x) | `2` | `-3.0` | `2.0` | `jbe` | `jb` | `fld x`<br>`fsin`<br>`fld n1`<br>`fadd x`<br>`fcos`<br>`fdiv` | `fld n2`<br>`fsub x`<br>`fsin`<br>`fld x`<br>`fsin`<br>`fmul` | `fld x`<br>`fmul n4`<br>`fcos` |
| s(1+x), 2-x, c2x | `2` | `0.0` | `2.0` | `jb` | `jbe` | `fld x`<br>`fmul n2`<br>`fcos` | `fld n2`<br>`fsub x` | `fld n1`<br>`fadd x`<br>`fsin` |
| s(2+x), c3x, 3*2^x | `4` | `2.0` | `4.0` | `jb` | `jb` | `fld x`<br>`fld n3`<br>`fscale` | `fld x`<br>`fmul n3`<br>`fcos` | `fld n2`<br>`fadd x`<br>`fsin` |
| s(2+x), c4x, 3*2^x | `4` | `2.0` | `4.0` | `jb` | `jb` | `fld x`<br>`fld n3`<br>`fscale` | `fld x`<br>`fmul n4`<br>`fcos` | `fld n2`<br>`fadd x`<br>`fsin` |
| s(x+2), c2x, 2-x | `2` | `0.0` | `2.0` | `jb` | `jbe` | `fld n2`<br>`fsub x` | `fld x`<br>`fmul n2`<br>`fcos` | `fld x`<br>`fadd n2`<br>`fsin` |
| s3x, c(3+x), round(x) | `4` | `1.0` | `2.6` | `jb` | `jb` | `fld x`<br>`frndint` | `fld n3`<br>`fadd x`<br>`fcos` | `fld x`<br>`fmul n3`<br>`fsin` |

### 描述版

①：结果的小数位数，填 2 或 4。

②、③：第一、二段的上界（`x<上界`/`x<=上界`）。

④、⑤：第一、二段的跳转指令。

`x<=边界` 用 `jbe`，`x<边界` 用 `jb`。比较和跳转见附录 [比较和条件跳转](/appendix/instructions#比较和条件跳转)。

⑥、⑦、⑧：第三、二、一段（倒序）的计算。

按题目公式写，指令见附录 [x87浮点运算指令说明](/appendix/instructions#x87浮点运算指令说明)。

### 注

模板中提前定义好了一些常量，如 `n1`、`n2`等，可以直接使用；不用的也可以删除。

符号简写见 [常见片段](/asm/common)。

乘法可交换，统一先 `fld x` 再 `fmul n...`。

`fsincos` 同时算栈顶的正弦和余弦（余弦在栈顶，正弦在下一层），所以 `sx+cx` 写成 `fld x`、`fsincos`、`fadd`；`fldlg2` 压入 lg 2，所以 `lg(x)` 写成 `fldlg2`、`fld x`、`fyl2x`。
