# 汇编 · 常见片段


**`<头>`**

```asm
includelib legacy_stdio_definitions.lib
includelib ucrtd.lib
ExitProcess proto
printf proto
scanf proto
```

**`<尾>`**

```asm
mov ecx,0
call ExitProcess
main endp
end
```

**完整骨架**

```asm
<头>
.data
fi db '...',0
fo db '...',0
a dq 0
b dq 0

.code
main proc
sub rsp,28h

lea rcx,fi
lea rdx,a
lea r8,b
call scanf

lea rcx,fo
mov rdx,a
mov r8,b
call printf

<尾>
```

**三角函数和数学函数简写**

三角函数和一些数学函数有时会集中大量出现，为了减少字数，这里规定一种简写。注意，简写只在这里使用，实际的题目和作答中仍是全称。

| 简写 | 含义 |
| --- | --- |
| `sx` | `sin x` |
| `cx` | `cos x` |
| `s(...)` | `sin(...)` |
| `c(...)` | `cos(...)` |
| `a(...)` | 绝对值 |
| `x**2` | `x*x` |
| `s2x` | `sin(2x)` |
| `c2x` | `cos(2x)` |
| `c4x` | `cos(4x)` |
| `s3x` | `sin(3x)` |
| `2s(3x)` | `2*sin(3x)` |
| `lg(x)` | `log10(x)` |

其中 `a(...)` 表示绝对值，即 `|...|`。