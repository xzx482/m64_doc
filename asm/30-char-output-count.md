# 汇编 · 一类字符输出或计数

## 30 一类字符输出或计数

**特征**：`键盘输入一串字符(最多80个字符)...`

### 简单版

```asm
<头>
.data
fi db '%c',0
fo db '%d',10,0
n dq 0
s dq 0

.code
main proc
sub rsp,28h

lst:
lea rcx,fi
lea rdx,s
call scanf

cmp rax,1
jne led
cmp s,0
jl led
cmp s,10
je led

①
②
jmp lst

led:
③

<尾>
```

| 区分点 | ① 判断 | ② 命中 | ③ 结束 |
| --- | --- | --- | --- |
| 大写字母的个数 | `cmp s,'A'`<br>`jl lst`<br>`cmp s,'Z'`<br>`jg lst` | `inc n` | `lea rcx,fo`<br>`mov rdx,n`<br>`call printf` |
| 数字 | `cmp s,'0'`<br>`jl lst`<br>`cmp s,'9'`<br>`jg lst` | `lea rcx,fi`<br>`mov rdx,s`<br>`call printf` | 无 |

### 解释

- 逐字符读 `%c`；`scanf` 返回不是 1、读到 0、读到换行 10 都结束。
- `①` 是筛选条件，`②` 是命中后的处理，`③` 是读完后的收尾。计数型把符合条件的字符 `inc n`，最后输出 `n`；输出型把符合条件的字符直接用 `%c` 打印，不需要 `n`，所以 `③` 为空。
- `fi` 既是输入格式也是输出字符的格式；计数型还要一个 `fo db '%d',10,0`。
- 只判断 `'A'..'Z'` 或 `'0'..'9'`，其余字符跳过。
