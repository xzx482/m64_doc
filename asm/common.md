# 汇编 · 常见片段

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
