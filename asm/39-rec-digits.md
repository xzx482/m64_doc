# 汇编 · 递归-数位输出

## 39 递归-数位输出

**特征**：`编一函数fun(int n)...各位数字输出。`

### 模板

```asm
<头>
.data
infmt byte '%I64d',0
fmt byte '%I64d',0
outfmt byte '%I64d,',0
fo byte '%I64d ',0
n dq 0

.code
fun proc
push rbx
push rsi
sub rsp,28h

mov rbx,rcx
cmp rbx,10
jb last

mov rax,rbx
mov rdx,0
mov rcx,10
div rcx
mov rsi,rdx
mov rcx,rax
call fun

lea rcx,①
mov rdx,rsi
call printf
jmp done

last:
lea rcx,①
mov rdx,rbx
call printf

done:
add rsp,28h
pop rsi
pop rbx
ret
fun endp

main proc
...
```

### 简单版

| 区分点 | ① |
| --- | --- |
| 逗号分隔 | outfmt |
| 空格分隔 | fo |

### 描述版

① 是输出格式标签：逗号分隔用题目已有的 `outfmt`，空格分隔用 `fo`。

先递归到高位，再打印当前位；`cmp rbx,10; jb last` 是只剩一位的情况。模板中两个输出格式都列出来了，按题目取用。
