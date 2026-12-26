# 汇编 · 几何图形计算

## 27 几何图形计算

**特征**：`编程求若干个...`

### 模板

```asm
<头>
.data
fi db '①',0
fo db '%.2f ',0 ;引号里面有一个空格
x dq 0
y dq 0
z dq 0
n dq 0
nd2 dq 2.0
pi dq 3.14

.code
main proc
sub rsp,28h

lst:
lea rcx,fi
lea rdx,x
lea r8,y
lea r9,z
call scanf

cmp eax,0
jle led

②
fstp n

lea rcx,fo
mov rdx,n
call printf

jmp lst

led:

<尾>
```

### 简单版

| 区分点 | ① | ② |
| --- | --- | --- |
| 圆的周长 | `%lf` | `fld x`<br>`fmul nd2`<br>`fmul pi` |
| 圆柱的侧面积公式 | `%lf %lf` | `fld x`<br>`fmul nd2`<br>`fmul pi`<br>`fmul y` |
| 长方体的表面积 | `%lf %lf %lf` | `fld x`<br>`fmul y`<br>`fld y`<br>`fmul z`<br>`fadd`<br>`fld x`<br>`fmul z`<br>`fadd`<br>`fmul nd2` |
| 长方形的周长 | `%lf %lf` | `fld x`<br>`fadd y`<br>`fmul nd2` |
| 直角三角形的周长 | `%lf %lf` | `fld x`<br>`fmul x`<br>`fld y`<br>`fmul y`<br>`fadd`<br>`fsqrt`<br>`fld x`<br>`fadd y`<br>`fadd` |

### 解释

- 输入格式串决定每组读几个数；模板固定多传 `y`、`z` 的地址，格式串用不到就不会读。
- `scanf` 返回 <=0 时结束循环；`cmp eax,0`、`jle led` 对应 EOF 或读取失败。
- 圆和圆柱都用 `π = 3.14`；长方体的表面积是 `2(ab+bc+ca)`；长方形的周长是 `2(a+b)`；直角三角形的周长是 `a+b+√(a²+b²)`。
- 模板统一保留 `nd2 dq 2.0`、`pi dq 3.14`；`x`、`y`、`z`、`n` 用 `dq`。
