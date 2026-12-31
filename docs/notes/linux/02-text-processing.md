---
date: '2026-12-26'
---

# 02 文本处理与管道

<ArticleMetadata />

[返回 Linux 学习笔记首页](./index.md)

> 目标：不离开终端就能查看、编辑、搜索、替换、统计文本。

## 1. 管道与重定向

```bash
cmd > out.txt          # 标准输出写入文件（覆盖）
cmd >> out.txt         # 追加
cmd 2> err.txt         # 标准错误写入文件
cmd > out.txt 2>&1     # 输出和错误都进 out.txt
cmd &> out.txt         # bash 简写，等价于输出和错误都进 out.txt
cmd < input.txt        # 从文件读标准输入
cmd1 | cmd2            # 管道：前一个的标准输出给后一个标准输入
cmd1 ; cmd2            # 顺序执行：前一个失败也继续
cmd1 && cmd2           # 前一个成功才执行后一个
cmd1 || cmd2           # 前一个失败才执行后一个
```

## 2. 查看文件

```bash
cat -n file.txt        # 带行号输出
less file.txt          # 分页查看（推荐大文件）
head -n 20 file.txt    # 前 20 行
tail -n 20 file.txt    # 后 20 行
tail -f train.log      # 实时跟踪日志（Ctrl+C 退出）
wc -l file.txt         # 行数；-w 词数，-c 字节数
```

`less` 常用键：`/关键词` 搜索、`n` 下一个、`G` 末尾、`g` 开头、`q` 退出、`Shift-F` 跟踪。

## 3. 编辑文件：vim 与 nano

### (a) vim

vim 是模式化编辑器：打开文件后不能直接输入，要先看清当前在哪个模式。

| 模式 | 怎么进入 | 能做什么 |
| --- | --- | --- |
| 普通模式 | 打开文件后默认；按 `Esc` 从其他模式返回 | 移动光标、删除、复制、粘贴 |
| 插入模式 | 普通模式按 `i` | 像普通编辑器一样输入文字 |
| 命令模式 | 普通模式按 `:`（英文冒号） | 保存、退出、查找替换 |

最常用的保存/退出命令（在命令模式输入）：

```text
:w        保存
:wq       保存并退出
:q        退出（没有修改时才成功）
:q!       不保存，强制退出
```

### (b) nano（更简单）

```bash
nano notes.txt
```

- 打开就能输入，方向键移动，不需要切换模式。
- 底部两行是快捷键提示，`^` 表示 `Ctrl` 键：
  - `Ctrl+S` 保存
  - `Ctrl+X` 退出（有未保存修改时会问是否保存）
  - `Ctrl+K` 剪切当前行，`Ctrl+U` 粘贴
  - `Ctrl+W` 搜索

## 4. 搜索：grep

```bash
grep "loss" train.log                 # 包含 loss 的行
grep -n "loss" train.log              # 带行号
grep -i "error" train.log             # 忽略大小写
grep -c "epoch" train.log             # 统计匹配行数
```

## 5. 替换：sed

```bash
sed 's/old/new/' file.txt          # 每行第一处
sed 's/old/new/g' file.txt         # 每行全部
sed -i 's/old/new/g' file.txt      # 直接改文件（无备份）
```

## 6. 对比文件：diff

```bash
diff a.txt b.txt             # 默认输出
diff -u a.txt b.txt          # 统一格式（类似 git diff）
diff -r dir1/ dir2/          # 递归比较目录
```

## 注意事项

- **重定向把输出清空了**：`>` 会先截断文件；想保留用 `>>`，或先 `cp` 备份。
- **`sed -i` 改坏了没有备份**：加 `.bak` 后缀，或先 `git diff`（如果文件在仓库里）。
- **`grep` 卡住**：可能在搜超大目录；明确给路径或文件。
- **vim 里直接关终端**：没保存的修改会丢；先按 `Esc`，再输入 `:wq` 回车。
- **`:q` 退不出去**：说明有未保存修改；用 `:wq` 保存，或 `:q!` 放弃修改。
