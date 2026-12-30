# 汇编 · 递归-Hanoi塔

## 47 递归-Hanoi塔

**特征**：`Hanoi(汉诺塔)问题...`

### 代码

```asm
<头>
.data
fmt byte '%I64d',0
n dq 0
fo byte '%I64d:%c-->%c',13,10,0
cnt dq 1

.code
hanoi proc
push rbx
push rsi
push rdi
push rbp
sub rsp,28h

mov rbx,rcx
mov rsi,rdx
mov rbp,r8
mov rdi,r9

cmp rbx,1
jne rec

lea rcx,fo
mov rdx,cnt
mov r8,rsi
mov r9,rdi
call printf
inc cnt
jmp done

rec:
mov rcx,rbx
dec rcx
mov rdx,rsi
mov r8,rdi
mov r9,rbp
call hanoi

lea rcx,fo
mov rdx,cnt
mov r8,rsi
mov r9,rdi
call printf
inc cnt

mov rcx,rbx
dec rcx
mov rdx,rbp
mov r8,rsi
mov r9,rdi
call hanoi

done:
add rsp,28h
pop rbp
pop rdi
pop rsi
pop rbx
ret
hanoi endp

main proc
sub rsp,28h
lea rcx,fmt
lea rdx,n
call scanf

mov rcx,n
mov rdx,'A'
mov r8,'B'
mov r9,'C'
call hanoi

<尾>
```
