# 汇编 · 条件求和

## 33 条件求和

**特征**：`输入若干正整数...`

### 模板

```asm
<头>
.data
fi db '%d',0
fo db '③',0
ff db '%I64d',0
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

### 简单版

| 区分点 | ① | ② | ③ |
| --- | --- | --- | --- |
| 除7余3 | `7` | `3` | `除7余3的整数和为:%d` |
| 能被3整除 | `3` | `0` | `能被3整除的整数和为:%d` |

### 描述版

①、②：判断条件“除以 ① 余 ②”。整除时 ② 填 0。

③：输出提示语，按题目示例写。

除法见附录 [整数运算指令说明](/appendix/instructions#整数运算指令说明)。
