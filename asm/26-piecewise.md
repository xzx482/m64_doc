# 汇编 · 分段函数

## 26 分段函数

**特征**：`编程完成下面计算公式...`

### 简单版

```asm
<头>
.data
fi db '%lf',0
fo db ⑥,0
x dq ?
y dq ?
⑦

.code
main proc
sub rsp,28h

lea rcx,fi
lea rdx,x
call scanf

①

③

⑤
jmp lbo

lbb:
④
jmp lbo

lba:
②

lbo:
lea rcx,fo
mov rdx,y
call printf

<尾>
```

| 区分点 | ① 第一段判断 | ② 第一段 | ③ 第二段判断 | ④ 第二段 | ⑤ 第三段 | ⑥ 输出格式串 | ⑦ 常数定义 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| c(1+x), 2^x-1, 4sx | `movsd xmm0,x`<br>`comisd xmm0,ndm1`<br>`jbe lba` | `fld nd1`<br>`fadd x`<br>`fcos`<br>`fstp y` | `movsd xmm0,x`<br>`comisd xmm0,nd1`<br>`jb lbb` | `fld x`<br>`f2xm1`<br>`fstp y` | `fld x`<br>`fsin`<br>`fmul nd4`<br>`fstp y` | `'%.4lf'` | `ndm1 dq -1.0`<br>`nd1 dq 1.0`<br>`nd4 dq 4.0` |
| c(1+x), s2x, 3-x | `movsd xmm0,x`<br>`comisd xmm0,ndm1`<br>`jbe lba` | `fld nd1`<br>`fadd x`<br>`fcos`<br>`fstp y` | `movsd xmm0,x`<br>`comisd xmm0,nd1`<br>`jb lbb` | `fld nd2`<br>`fmul x`<br>`fsin`<br>`fstp y` | `fld nd3`<br>`fsub x`<br>`fstp y` | `'%.2lf'` | `ndm1 dq -1.0`<br>`nd1 dq 1.0`<br>`nd2 dq 2.0`<br>`nd3 dq 3.0` |
| c(1-x), s(x/2), 3*x | `movsd xmm0,x`<br>`comisd xmm0,ndm1`<br>`jb lba` | `fld nd1`<br>`fsub x`<br>`fcos`<br>`fstp y` | `movsd xmm0,x`<br>`comisd xmm0,nd1`<br>`jb lbb` | `fld x`<br>`fdiv nd2`<br>`fsin`<br>`fstp y` | `fld nd3`<br>`fmul x`<br>`fstp y` | `'%.2lf'` | `ndm1 dq -1.0`<br>`nd1 dq 1.0`<br>`nd2 dq 2.0`<br>`nd3 dq 3.0` |
| c(2+x), s2x, 3*log2(x) | `movsd xmm0,x`<br>`comisd xmm0,ndm2`<br>`jbe lba` | `fld nd2`<br>`fadd x`<br>`fcos`<br>`fstp y` | `movsd xmm0,x`<br>`comisd xmm0,nd2`<br>`jb lbb` | `fld x`<br>`fmul nd2`<br>`fsin`<br>`fstp y` | `fld nd3`<br>`fld x`<br>`fyl2x`<br>`fstp y` | `'%.4lf'` | `ndm2 dq -2.0`<br>`nd2 dq 2.0`<br>`nd3 dq 3.0` |
| c(2-x), s2x, 5*log2(x+1) | `movsd xmm0,x`<br>`comisd xmm0,ndm1`<br>`jbe lba` | `fld nd2`<br>`fsub x`<br>`fcos`<br>`fstp y` | `movsd xmm0,x`<br>`comisd xmm0,nd2p5`<br>`jb lbb` | `fld nd2`<br>`fmul x`<br>`fsin`<br>`fstp y` | `fld nd5`<br>`fld x`<br>`fadd nd1`<br>`fyl2x`<br>`fstp y` | `'%.4lf'` | `ndm1 dq -1.0`<br>`nd1 dq 1.0`<br>`nd2 dq 2.0`<br>`nd2p5 dq 2.5`<br>`nd5 dq 5.0` |
| c(3+x), s(2-x), sx+cx | `movsd xmm0,x`<br>`comisd xmm0,ndm3`<br>`jbe lba` | `fld nd3`<br>`fadd x`<br>`fcos`<br>`fstp y` | `movsd xmm0,x`<br>`comisd xmm0,nd2`<br>`jb lbb` | `fld nd2`<br>`fsub x`<br>`fsin`<br>`fstp y` | `fld x`<br>`fsin`<br>`fld x`<br>`fcos`<br>`fadd`<br>`fstp y` | `'%.2lf'` | `ndm3 dq -3.0`<br>`nd2 dq 2.0`<br>`nd3 dq 3.0` |
| c(x/3), 2s(3x), lg(x) | `movsd xmm0,x`<br>`comisd xmm0,nd2`<br>`jbe lba` | `fld x`<br>`fdiv nd3`<br>`fcos`<br>`fstp y` | `movsd xmm0,x`<br>`comisd xmm0,nd6`<br>`jb lbb` | `fld nd3`<br>`fmul x`<br>`fsin`<br>`fmul nd2`<br>`fstp y` | `fld1`<br>`fld x`<br>`fyl2x`<br>`fld1`<br>`fld nd10`<br>`fyl2x`<br>`fdiv`<br>`fstp y` | `'%.4lf'` | `nd2 dq 2.0`<br>`nd3 dq 3.0`<br>`nd6 dq 6.0`<br>`nd10 dq 10.0` |
| c4x, s(2-x)*sx, sx/c(1+x) | `movsd xmm0,x`<br>`comisd xmm0,ndm3`<br>`jbe lba` | `fld nd4`<br>`fmul x`<br>`fcos`<br>`fstp y` | `movsd xmm0,x`<br>`comisd xmm0,nd2`<br>`jb lbb` | `fld nd2`<br>`fsub x`<br>`fsin`<br>`fld x`<br>`fsin`<br>`fmul`<br>`fstp y` | `fld x`<br>`fsin`<br>`fld nd1`<br>`fadd x`<br>`fcos`<br>`fdiv`<br>`fstp y` | `'%.2lf'` | `ndm3 dq -3.0`<br>`nd1 dq 1.0`<br>`nd2 dq 2.0`<br>`nd4 dq 4.0` |
| s(1+x), 2-x, c2x | `movsd xmm0,x`<br>`comisd xmm0,nd0`<br>`jb lba` | `fld nd1`<br>`fadd x`<br>`fsin`<br>`fstp y` | `movsd xmm0,x`<br>`comisd xmm0,nd2`<br>`jbe lbb` | `fld nd2`<br>`fsub x`<br>`fstp y` | `fld nd2`<br>`fmul x`<br>`fcos`<br>`fstp y` | `'%.2lf'` | `nd0 dq 0.0`<br>`nd1 dq 1.0`<br>`nd2 dq 2.0` |
| s(2+x), c4x, 3*2^x | `movsd xmm0,x`<br>`comisd xmm0,nd2`<br>`jb lba` | `fld nd2`<br>`fadd x`<br>`fsin`<br>`fstp y` | `movsd xmm0,x`<br>`comisd xmm0,nd4`<br>`jb lbb` | `fld x`<br>`fmul nd4`<br>`fcos`<br>`fstp y` | `fld x`<br>`fld nd3`<br>`fscale`<br>`fstp y` | `'%.4lf'` | `nd2 dq 2.0`<br>`nd3 dq 3.0`<br>`nd4 dq 4.0` |
| s(x+2), c2x, 2-x | `movsd xmm0,x`<br>`comisd xmm0,nd0`<br>`jb lba` | `fld x`<br>`fadd nd2`<br>`fsin`<br>`fstp y` | `movsd xmm0,x`<br>`comisd xmm0,nd2`<br>`jbe lbb` | `fld x`<br>`fmul nd2`<br>`fcos`<br>`fstp y` | `fld nd2`<br>`fsub x`<br>`fstp y` | `'%.2lf'` | `nd0 dq 0.0`<br>`nd2 dq 2.0` |
| s3x, c(3+x), round(x) | `movsd xmm0,x`<br>`comisd xmm0,nd1`<br>`jb lba` | `fld nd3`<br>`fmul x`<br>`fsin`<br>`fstp y` | `movsd xmm0,x`<br>`comisd xmm0,nd2p6`<br>`jb lbb` | `fld nd3`<br>`fadd x`<br>`fcos`<br>`fstp y` | `fld x`<br>`frndint`<br>`fstp y` | `'%.4lf'` | `nd1 dq 1.0`<br>`nd2p6 dq 2.6`<br>`nd3 dq 3.0` |

①、③ 是两段判断，②、④、⑤ 是对应三段的计算，⑥ 是输出格式串，⑦ 是本题用到的常数。②、④、⑤ 里都已写好 `fstp y`。

### 解释

- `comisd` 判区间：`x<=a` 用 `jbe`，`x<a` 用 `jb`，`x>=a` 用 `jae`，`x>a` 用 `ja`。模板先判第一段，再判第二段，剩下的落到第三段；①、③ 里的 `jbe/jb` 和跳转标签一起抄。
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

- 常数命名按值写：`ndm3` = -3，`nd2p5` = 2.5，`nd2p6` = 2.6，`nd10` = 10；⑦ 只列本题用到的常数，按表抄即可。
- `fi` 用 `%lf`，`fo` 用 `%.2lf` 或 `%.4lf`；`x`、`y` 用 `dq`。三段计算结束后统一从 `lbo` 输出 `y`。
