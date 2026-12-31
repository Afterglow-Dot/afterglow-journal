---
date: '2026-12-26'
---

# 05 撤销与恢复

<ArticleMetadata />

[返回 Git 学习笔记首页](./index.md)

> 目标：改错了、提交错了、推送错了，都能安全退回去。

## 0. 先判断：改动在哪一层？

| 状态 | 想做什么 | 命令 |
| --- | --- | --- |
| 工作区改了，未 add | 丢弃改动 | `git restore <file>` |
| 已 add，未 commit | 取消暂存 | `git restore --staged <file>` |
| 已 commit，未 push | 改提交 / 回退 | `git commit --amend` / `git reset` |
| 已 push | 撤销某次提交 | `git revert <hash>` |

**原则**：破坏性命令前先 `git status`，必要时 `git stash` 或复制整个目录。

## 1. 丢弃工作区改动

```bash
git restore file.py                    # 丢弃单个文件未暂存的修改
git restore .                          # 丢弃当前目录所有未暂存修改（危险）
git restore --source=HEAD~1 file.py    # 把文件恢复成上一次提交的版本
```

注意：`restore` 丢弃的改动**无法找回**（没进过暂存区/提交）。

## 2. 取消暂存（保留改动）

```bash
git restore --staged file.py   # 从暂存区撤回，工作区不变
git restore --staged .         # 全部取消暂存
```

## 3. 回退提交：git reset

```bash
git reset --soft HEAD~1    # 撤销提交，改动留在暂存区
git reset HEAD~1           # 撤销提交和暂存，改动留在工作区
git reset --hard HEAD~1    # 撤销提交并丢弃所有改动（危险！）
git reset --hard <hash>    # 回到指定提交
```

- `HEAD~1` = 上一个提交，`HEAD~3` = 往前 3 个。
- `--hard` 会丢掉未提交的修改，执行前确认 `git status` 是干净的，或先 `git stash`。

## 4. 撤销已推送的提交：git revert

```bash
git revert <hash>              # 生成一个“反向提交”，安全
git revert HEAD                # 撤销最新提交
git revert HEAD~2..HEAD        # 撤销最近 2 个（范围不含 HEAD~2）
git revert -n <hash>           # 只改工作区/暂存区，不自动提交
```

`revert` 不删除历史，适合公共分支；`reset` 改写历史，只适合尚未推送的个人分支。
