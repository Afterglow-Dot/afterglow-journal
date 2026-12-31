---
date: '2026-12-26'
---

# 06 分支与冲突

<ArticleMetadata />

[返回 Git 学习笔记首页](./index.md)

> 目标：用分支隔离main，能合并、能解决冲突、了解 rebase 。

## 1. 分支是什么

分支只是一个指向提交的**指针**，创建/切换几乎零成本。`HEAD` 指向当前分支。

```
main:     A---B---C
                    \
feature:             D---E
```

## 2. 查看分支

```bash
git branch              # 本地分支，* 为当前
git branch -a           # 含远程分支
git branch -r           # 只看远程
git branch -vv          # 含跟踪信息和最后提交
git branch --show-current  #显示当前所在分支的名字。
```

## 3. 创建与切换

```bash
git switch -c feature/你的功能   # 新建并切换分支
git switch main                  # 切换到已有分支
git switch -                     # 回到上一个分支
```

命名建议：`feature/功能名`（如 `feature/你的功能`）、`fix/问题简述`、`docs/主题`。

## 4. 删除与重命名

```bash
git branch -d feature/你的功能    # 已合并才能删
git branch -D feature/你的功能    # 强制删除（未合并也删，慎用）
git branch -m old-name new-name  # 重命名
git push origin --delete feature/你的功能   # 删除远程分支
```

## 5. 合并：git merge

```bash
git switch main
git merge feature/你的功能
```

三种结果：

- **Fast-forward**：main 没有新提交，直接前移指针。
- **3-way merge**：双方都有新提交，生成一个合并提交。
- **冲突**：同一文件的同一区域被两边修改。

常用参数：

```bash
git merge --no-ff feature/你的功能  # 强制生成合并提交，保留分支痕迹
git merge --squash feature/你的功能 # 压成一个提交放进暂存区，需再 commit
git merge --abort                   # 放弃本次合并，回到合并前
```

## 6. 解决冲突

冲突时 `git status` 会列出 `both modified` 文件，文件内出现：

```
<<<<<<< HEAD
当前分支的版本
=======
要合并进来的版本
>>>>>>> feature/你的功能
```

步骤：

1. 打开文件，删掉标记，保留正确内容（可结合两边）。
2. `git add <file>` 标记已解决。
3. `git commit`（merge 场景）或 `git merge --continue`。
4. 想放弃：`git merge --abort`。

辅助命令：

```bash
git diff --name-only --diff-filter=U   # 列出冲突文件
git checkout --ours <file>             # 整文件取当前分支版本
git checkout --theirs <file>           # 整文件取对方版本
```

## 7. rebase

```bash
git switch feature/你的功能
git rebase main          # 把 feature 的提交“搬”到 main 最新之后
```

- 得到线性历史，看起来更干净。
- 冲突处理：解决 → `git add` → `git rebase --continue`；放弃用 `git rebase --abort`。
- 日常更常用 `git pull --rebase origin main`。
