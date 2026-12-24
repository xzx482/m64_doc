# 汇编 · 几何图形计算

## 27 几何图形计算

**特征**：`编程求若干个...`

### 简单版

```asm
<头>
.data
fi db ①,0
fo db '%.2f ',0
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
②
call scanf

cmp rax,③
jne led

④

lea rcx,fo
mov rdx,n
call printf

jmp lst

led:

<尾>
```

| 区分点 | ① 输入格式串 | ② scanf 参数 | ③ 每组个数 | ④ 计算 |
| --- | --- | --- | --- | --- |
| 圆的周长 | `'%lf'` | `lea rdx,x` | 1 | `fld x`<br>`fmul nd2`<br>`fmul pi`<br>`fstp n` |
| 圆柱的侧面积公式 | `'%lf %lf'` | `lea rdx,x`<br>`lea r8,y` | 2 | `fld x`<br>`fmul nd2`<br>`fmul pi`<br>`fmul y`<br>`fstp n` |
| 长方体的表面积 | `'%lf %lf %lf'` | `lea rdx,x`<br>`lea r8,y`<br>`lea r9,z` | 3 | `fld x`<br>`fmul y`<br>`fld y`<br>`fmul z`<br>`fadd`<br>`fld x`<br>`fmul z`<br>`fadd`<br>`fmul nd2`<br>`fstp n` |
| 长方形的周长 | `'%lf %lf'` | `lea rdx,x`<br>`lea r8,y` | 2 | `fld x`<br>`fadd y`<br>`fmul nd2`<br>`fstp n` |
| 直角三角形的周长 | `'%lf %lf'` | `lea rdx,x`<br>`lea r8,y` | 2 | `fld x`<br>`fmul x`<br>`fld y`<br>`fmul y`<br>`fadd`<br>`fsqrt`<br>`fld x`<br>`fadd y`<br>`fadd`<br>`fstp n` |

① 是输入格式串，② 是 scanf 参数，③ 是每组输入个数，④ 是计算代码（末尾已 `fstp n`）。

### 解释

- 循环读若干组，`cmp rax,③`、`jne led` 结束；`fo` 是 `%.2f `，末尾有一个空格。
- ① 和 ② 一起决定每组读几个数：1 个用 `'%lf'` + `lea rdx,x`，2 个加 `lea r8,y`，3 个再加 `lea r9,z`；③ 相应改为 1/2/3。
- 各组公式见 ④：圆和圆柱都用 `π = 3.14`；长方体的表面积是 `2(ab+bc+ca)`；长方形的周长是 `2(a+b)`；直角三角形的周长是 `a+b+√(a²+b²)`。
- 模板统一保留 `nd2 dq 2.0`、`pi dq 3.14`；`x`、`y`、`z`、`n` 用 `dq`。
- `sub rsp,28h` 够用；输出后用 `jmp lst` 继续读下一组。`led` 处不再输出。
