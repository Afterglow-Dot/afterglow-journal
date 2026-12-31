---
date: '2026-12-26'
---

# 04 远程协作

<ArticleMetadata />

[返回 Git 学习笔记首页](./index.md)

> 目标：把本地仓库推送到远端。

## 1. 管理远程

```bash
git remote -v                                  # 查看远程及 URL
git remote add origin <url>                    # 添加
git remote set-url origin <new-url>            # 改地址（HTTPS/SSH 切换常用）
git remote rename origin upstream              # 重命名
git remote remove backup                       # 删除
git remote show origin                         # 详细信息
```

## 2. 推送：git push

```bash
git push -u origin main    # 首次推送并建立跟踪关系
git push                   # 之后直接推当前分支
git push origin dev        # 推到指定分支
git push --tags            # 推送标签
git push origin --delete dev   # 删除远程分支
```

`-u`（`--set-upstream`）只需第一次；之后 `git branch -vv` 能看到 `[origin/main]` 跟踪信息。

推到功能分支后，通常还要发起 PR 让改动进入 `main`；完整流程见 [Pull Request 与代码评审](07-pull-request.md)。

## 3. 拉取：fetch 与 pull

```bash
git fetch origin           # 只下载，不改工作区
git fetch --all --prune    # 所有远程，并清理已删除的远程分支引用
git pull                   # = fetch + merge
git pull --rebase          # = fetch + rebase（历史线性）
```

区别：

- `fetch` 安全，先看清 `git log HEAD..origin/main` 再决定合并。
- `pull` 直接合并，可能有冲突；`pull --rebase` 把本地提交“挪”到远端最新之后。
