# 汇编 · 分段函数

## 26 分段函数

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

④

.code
main proc
sub rsp,28h

lea rcx,fi
lea rdx,x
call scanf

movsd xmm0,x
comisd xmm0,nc1
⑤ lba

movsd xmm0,x
comisd xmm0,nc2
⑥ lbb

⑦
jmp lbo

lbb:
⑧
jmp lbo

lba:
⑨

lbo:
fstp y
lea rcx,fo
mov rdx,y
call printf

<尾>
```

### 简单版

| 区分点 | ① | ② | ③ | ④ | ⑤ | ⑥ | ⑦ | ⑧ | ⑨ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| c(1+x), 2^x-1, 4sx | `4` | `-1.0` | `1.0` | `nd1 dq 1.0`<br>`nd4 dq 4.0` | `jbe` | `jb` | `fld x`<br>`fsin`<br>`fmul nd4` | `fld x`<br>`f2xm1` | `fld nd1`<br>`fadd x`<br>`fcos` |
| c(1+x), s2x, 3-x | `2` | `-1.0` | `1.0` | `nd1 dq 1.0`<br>`nd2 dq 2.0`<br>`nd3 dq 3.0` | `jbe` | `jb` | `fld nd3`<br>`fsub x` | `fld nd2`<br>`fmul x`<br>`fsin` | `fld nd1`<br>`fadd x`<br>`fcos` |
| c(1-x), s(x/2), 3*x | `2` | `-1.0` | `1.0` | `nd1 dq 1.0`<br>`nd2 dq 2.0`<br>`nd3 dq 3.0` | `jb` | `jb` | `fld nd3`<br>`fmul x` | `fld x`<br>`fdiv nd2`<br>`fsin` | `fld nd1`<br>`fsub x`<br>`fcos` |
| c(2+x), s2x, 3*log2(x) | `4` | `-2.0` | `2.0` | `nd2 dq 2.0`<br>`nd3 dq 3.0` | `jbe` | `jb` | `fld nd3`<br>`fld x`<br>`fyl2x` | `fld x`<br>`fmul nd2`<br>`fsin` | `fld nd2`<br>`fadd x`<br>`fcos` |
| c(2-x), s2x, 5*log2(x+1) | `4` | `-1.0` | `2.5` | `nd1 dq 1.0`<br>`nd2 dq 2.0`<br>`nd5 dq 5.0` | `jbe` | `jb` | `fld nd5`<br>`fld x`<br>`fadd nd1`<br>`fyl2x` | `fld nd2`<br>`fmul x`<br>`fsin` | `fld nd2`<br>`fsub x`<br>`fcos` |
| c(3+x), s(2-x), sx+cx | `2` | `-3.0` | `2.0` | `nd2 dq 2.0`<br>`nd3 dq 3.0` | `jbe` | `jb` | `fld x`<br>`fsin`<br>`fld x`<br>`fcos`<br>`fadd` | `fld nd2`<br>`fsub x`<br>`fsin` | `fld nd3`<br>`fadd x`<br>`fcos` |
| c(x/3), 2s(3x), lg(x) | `4` | `2.0` | `6.0` | `nd2 dq 2.0`<br>`nd3 dq 3.0`<br>`nd10 dq 10.0` | `jbe` | `jb` | `fld1`<br>`fld x`<br>`fyl2x`<br>`fld1`<br>`fld nd10`<br>`fyl2x`<br>`fdiv` | `fld nd3`<br>`fmul x`<br>`fsin`<br>`fmul nd2` | `fld x`<br>`fdiv nd3`<br>`fcos` |
| c4x, s(2-x)*sx, sx/c(1+x) | `2` | `-3.0` | `2.0` | `nd1 dq 1.0`<br>`nd2 dq 2.0`<br>`nd4 dq 4.0` | `jbe` | `jb` | `fld x`<br>`fsin`<br>`fld nd1`<br>`fadd x`<br>`fcos`<br>`fdiv` | `fld nd2`<br>`fsub x`<br>`fsin`<br>`fld x`<br>`fsin`<br>`fmul` | `fld nd4`<br>`fmul x`<br>`fcos` |
| s(1+x), 2-x, c2x | `2` | `0.0` | `2.0` | `nd1 dq 1.0`<br>`nd2 dq 2.0` | `jb` | `jbe` | `fld nd2`<br>`fmul x`<br>`fcos` | `fld nd2`<br>`fsub x` | `fld nd1`<br>`fadd x`<br>`fsin` |
| s(2+x), c4x, 3*2^x | `4` | `2.0` | `4.0` | `nd2 dq 2.0`<br>`nd3 dq 3.0`<br>`nd4 dq 4.0` | `jb` | `jb` | `fld x`<br>`fld nd3`<br>`fscale` | `fld x`<br>`fmul nd4`<br>`fcos` | `fld nd2`<br>`fadd x`<br>`fsin` |
| s(x+2), c2x, 2-x | `2` | `0.0` | `2.0` | `nd2 dq 2.0` | `jb` | `jbe` | `fld nd2`<br>`fsub x` | `fld x`<br>`fmul nd2`<br>`fcos` | `fld x`<br>`fadd nd2`<br>`fsin` |
| s3x, c(3+x), round(x) | `4` | `1.0` | `2.6` | `nd3 dq 3.0` | `jb` | `jb` | `fld x`<br>`frndint` | `fld nd3`<br>`fadd x`<br>`fcos` | `fld nd3`<br>`fmul x`<br>`fsin` |

### 解释

- `nc1`、`nc2` 是比较用的两个边界，`nd...` 是公式里的常数。
- `comisd` 判区间：`x<=a` 用 `jbe`，`x<a` 用 `jb`。模板先判第一段，再判第二段，剩下的落到第三段。
- 记号：`s(...)` = sin，`c(...)` = cos，`s2x`/`c2x`/`c4x`/`s3x` 表示 `sin(2x)`/`cos(2x)`/`cos(4x)`/`sin(3x)`，`2s(3x)` = 2*sin(3x)。
- 特殊式子：

  | 题目要求 | 写法 |
  | --- | --- |
  | `round(x)` | `fld x` + `frndint` |
  | `2^x-1` | `fld x` + `f2xm1` |
  | `3*2^x` | `fld x` + `fld nd3` + `fscale` |
  | `3*log2(x)` | `fld nd3` + `fld x` + `fyl2x` |
  | `5*log2(x+1)` | `fld nd5` + `fld x` + `fadd nd1` + `fyl2x` |
  | `lg(x)` | `fld1` + `fld x` + `fyl2x` + `fld1` + `fld nd10` + `fyl2x` + `fdiv` |

- 公式常数按值命名（如 `nd1` = 1.0、`nd10` = 10.0）；比较边界用 `nc1`/`nc2`，公式常数用 `nd...`。
