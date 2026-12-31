---
date: '2026-12-26'
---

# 03 历史与差异

<ArticleMetadata />

[返回 Git 学习笔记首页](./index.md)

> 目标：快速回答“改了什么、谁改的、哪次提交引入的”。

## 1. 提交历史：git log

```bash
git log --oneline --graph --decorate --all   # 最常用总览
git log -n 5                                 # 最近 5 条
git log --stat                               # 每次提交改了哪些文件/行数
git log -p                                   # 带完整 diff
```

## 2. 看某次提交：git show

```bash
git show                    # 最新提交
git show HEAD~1             # 上一次
git show <hash> --stat      # 只看改了哪些文件
git show <hash>:path/file   # 该提交时文件的内容
git show <hash> -- path     # 该提交中某文件的 diff
```

## 3. 差异：git diff

先记住三个比较对象：工作区、暂存区、HEAD。

| 命令 | 比较 |
| --- | --- |
| `git diff` | 工作区 vs 暂存区（还没 add 的改动） |
| `git diff --staged` | 暂存区 vs HEAD（下次提交会包含什么） |
| `git diff HEAD` | 工作区 + 暂存区 vs HEAD（所有未提交改动） |
| `git diff <commit>` | 工作区 vs 指定提交 |
| `git diff A B` | 两个提交之间 |
| `git diff A..B` | 同上（从 A 到 B） |
| `git diff A...B` | A 和 B 的分叉点到 B（看分支引入了什么） |

实用参数：

```bash
git diff --stat          # 只看统计
git diff --name-only     # 只看文件名
git diff --word-diff     # 按词显示，适合改文档
git diff -- path/file    # 只看某文件
git diff --cached        # 同 --staged
git diff --check         # 只检查空白/冲突标记问题，不显示内容
```

### 提交前自查四步

提交前先看改了什么：

```bash
git status --short     # 1. 哪些文件动了（两列状态码见 02 篇）
git diff               # 2. 未暂存的具体改动
git diff --staged      # 3. 这次提交将包含什么（= --cached）
git diff --check       # 4. 有没有空白错误、残留的冲突标记
```

**`git status --short`（`-s`）** 一屏看完整个仓库的状态：

```
$ git status --short
 M git/03-log-diff.md     # 工作区改了，未暂存
M  git/04-remote.md       # 已暂存
MM git/02-add-commit.md   # 暂存后又改了
A  git/07-Pull Request.md  # 新文件已暂存
D  notes/old-draft.md     # 已暂存删除
?? notes/draft.md         # 未跟踪
```

未跟踪的**目录**默认只显示目录名；要看里面每个文件加 `-uall`。加 `-b` 还会带上当前分支和领先/落后信息（`git status -sb`）。

**`git diff`** 是“改了什么”的原始依据：默认输出工作区相对暂存区的差异，也就是“还没 `git add` 的部分”。提交前用它确认没有夹带无关改动、没有误删、没有调试代码。

**`git diff --check`** 只做检查、不改文件，专门查看三类容易混进提交的问题：

1. **行尾多余空白**（trailing whitespace）——很多项目/CI 会因此报错，也会让 diff 出现无意义的变更。
2. **文件末尾多余空行**（new blank line at EOF）。
3. **残留的冲突标记**（`<<<<<<<`、`=======`、`>>>>>>>`）——解决冲突后忘了删，`--check` 会直接提示。

```
$ git diff --check
docs/note.md:12: trailing whitespace.
+这一行末尾多了空格
docs/note.md:30: leftover conflict marker
+<<<<<<< HEAD
docs/note.md:44: new blank line at EOF.
```

格式是 `文件:行号: 问题`，`+` 开头那行是被点名的问题行。**没有输出就说明是干净的**；有问题时退出码非 0。

检查范围跟着 diff 走：默认看工作区，`git diff --cached --check` 看暂存区，`git diff HEAD --check` 看全部未提交改动。

**顺序建议**：先 `git status --short` 看范围，再 `git diff` 看内容，`git diff --check` 清格式，最后 `git add` 并 `git diff --staged` 复核。

## 注意事项

- **`git diff` 为空但文件确实改了**：改动已 `git add`，用 `git diff --staged`；或者只是换行符/权限变化。
- **`git status --short` 只显示 `?? notes/`**：未跟踪目录被折叠了，加 `-uall` 看具体文件。
