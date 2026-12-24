# 汇编 · 条件求和

## 31 条件求和

**特征**：`输入若干正整数...`

### 简单版

```asm
<头>
.data
fi db '%d',0
fo db ③,0
n dq 0
s dq 0

.code
main proc
sub rsp,28h

lst:
lea rcx,fi
lea rdx,n
call scanf

cmp rax,1
jne led

mov rax,n
cdq
mov rbx,①
idiv rbx

cmp rdx,②
jne lst

mov rax,n
add s,rax
jmp lst

led:
lea rcx,fo
mov rdx,s
call printf

<尾>
```

| 区分点 | ① 除数 | ② 余数 | ③ 输出格式串 |
| --- | --- | --- | --- |
| 除7余3 | 7 | 3 | `'除7余3的整数和为:%d'` |
| 能被3整除 | 3 | 0 | `'能被3整除的整数和为:%d'` |

### 解释

- 每次读一个整数，`scanf` 返回不是 1 就结束。
- `①`、`②`、`③` 分别是除数、余数和输出格式串，直接按表替换。
- `mov rax,n; cdq; mov rbx,①; idiv rbx`：`rdx` 是余数；和 `②` 比较，不等就跳过。
- 符合条件时 `add s,rax`。`s` 初值为 0；最后输出累加和。
- `fo` 里的提示语按题目抄，`③` 已经把两题的格式串列在表里。
