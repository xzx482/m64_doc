# 汇编 · 子程序-区间条件求和

## 40 子程序-区间条件求和

**特征**：`编写子程序Sum{}求整数...`

### 模板

```asm
<头>
.data
numa dq ?
numb dq ?
Infmt byte '%I64d %I64d',0
Outfmt byte '%I64d',0

.code
Sum① proc
mov rsi,rdx
mov r9,0
mov ebx,②

lst:
cmp rcx,rsi
jge led
mov rax,rcx
cqo
idiv rbx

cmp rdx,③
jne nu
add r9,rcx
nu:

inc rcx
jmp lst
led:

mov rax,r9
ret
Sum① endp ;这里还是①

main proc
...
```

### 简单版

| 区分点 | ① | ② | ③ |
| --- | --- | --- | --- |
| D4R0 | D4R0 | 4 | 0 |
| D4R1 | D4R1 | 4 | 1 |
| D4R2 | D4R2 | 4 | 2 |
| D4R3 | D4R3 | 4 | 3 |
| Multiple5 | Multiple5 | 5 | 0 |
| Multiple7 | Multiple7 | 7 | 0 |

### 描述版

①：与区分点相同

②：除数

③：余数
