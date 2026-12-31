---
date: '2026-12-26'
---

# 07 Pull Request 与代码评审

<ArticleMetadata />

[返回 Git 学习笔记首页](./index.md)

> 目标：理解 PR 是什么、什么时候该用，能独立完成“开分支 → 提交 → 推送 → 发起 PR → 评审修改 → 合并 → 清理”的完整流程。

## 1. PR 是什么

**Pull Request（PR）** 是代码托管平台的功能：请求维护者把你分支上的提交合并进目标分支。它本身不是 Git 命令，`git push` 之后在网页或 CLI 里发起。

一次 PR 大致对应这样一段历史：

```
main:     A---B-----------M
               \         /
feat/xxx:       C---D---E
```

PR 讨论的是 `C`、`D`、`E` 三个提交；`M` 是合并后产生的结果（squash / rebase 合并则没有 `M`）。

## 2. 什么时候用

适合用 PR：

- 多人协作，改动进 `main` 前需要别人看一眼。
- 自己一个人，但想让 CI 跑测试、留下“为什么改”的记录。

不必用 PR：

- 纯个人仓库、只有自己一台机器，直接推 `main` 更省事。

## 3. 前置条件

- 仓库已托管在 GitHub / GitLab 。
- 对目标分支有写权限；没有权限时走 fork。

## 4. 标准流程：同仓库分支

### 4.1 同步主干，开功能分支

```bash
git switch main
git pull --rebase
git switch -c feat/xxx
```

### 4.2 提交并推送

```bash
git add <file>
git commit -m "feat: 说明改了什么"
git push -u origin feat/xxx
```

推送成功后，终端通常会直接给出创建 PR 的链接。

### 4.3 发起 PR

- **GitHub**：打开链接，或仓库页 `Pull requests` → `New pull request`；`base` 选 `main`，`compare` 选 `feat/xxx`。

标题和描述建议：

- 标题：一句话说明改动，和提交信息保持一致。
- 描述：**为什么改**、**怎么验证**、**影响范围**。

### 4.4 评审与修改

- 评审意见在 PR 页面讨论；改完继续 `commit` + `push`，PR 会自动更新，**不要重新开一个 PR**。
- 需要同步主干时：

```bash
git fetch origin
git merge origin/main        # 或 git rebase origin/main
git push
```

### 4.5 合并：三种方式

PR 的“合并”底层仍然是 Git 的合并，平台只是把选择权做成了按钮。假设合并前：

```
main:     A---B
               \
feat/xxx:       C---D
```

#### 方式一：Merge commit（创建合并提交）

```
main:     A---B-------M
               \     /
feat/xxx:       C---D
```

- 生成新的合并提交 `M`，它有两个父提交：`B` 和 `D`。
- 分支拓扑原样保留，`git log --graph` 能看出“这些提交来自哪个实验分支”。
- 本地等价：

```bash
git switch main
git merge --no-ff feat/xxx
```

`--no-ff` 强制生成合并提交；不加时，如果 `main` 没动过会直接 fast-forward。

适合：想保留实验分支的完整脉络；多人长期分支；需要按分支整体回滚。

#### 方式二：Squash and merge（压缩成一个提交）

```
main:     A---B---S
```

- 把 `C`、`D` 的改动合并成一个新提交 `S` 放到 `main` 上，`S` 只有一个父提交 `B`。
- `main` 历史是一条直线，每个 PR 对应一个提交。
- 原来的 `C`、`D` 不会进入 `main` 的历史（仍留在 PR 页面和原分支里）。
- 本地等价：

```bash
git switch main
git merge --squash feat/xxx
git commit -m "feat: ..."   # merge --squash 不会自动提交
```

适合：分支上有很多 `wip`、`fix typo`；希望 `main` 一个 PR 一个提交；个人功能分支。

#### 方式三：Rebase and merge（变基后合并）

```
main:     A---B---C'---D'
```

- 把 `C`、`D` 逐个“重放”到 `B` 之后，得到新提交 `C'`、`D'`（hash 变了），然后 `main` 直接前移。
- 没有合并提交，历史线性，但每个提交都保留。
- 本地等价：

```bash
git switch feat/xxx
git rebase main
git switch main
git merge --ff-only feat/xxx
```

适合：团队要求线性历史；提交本身已经整理干净；每个提交都值得单独保留。
注意：hash 被改写，别人不能基于旧 `C`、`D` 继续开发；有冲突时通常要在本地 rebase 解决后再推送。

#### 三种方式对比

| 维度 | Merge commit | Squash | Rebase |
| --- | --- | --- | --- |
| `main` 历史 | 非线性，有分叉 | 线性 | 线性 |
| 提交数量 | 原提交 + 1 个合并提交 | 1 个 | 原提交数（hash 改变） |
| 是否保留分支拓扑 | 是 | 否 | 否 |
| 主要风险 | 历史复杂 | 丢失细粒度提交 | 改写 hash，影响他人 |

#### 怎么选

- 仓库的分支想留完整迭代过程 → **Merge commit**。
- 分支上全是零碎提交，只想要“一个 PR 一个提交” → **Squash**。
- 团队明确要求线性历史，且提交已经整理好 → **Rebase**。
- 已经用 Merge commit 合过的主干，不要再对同一分支 rebase 后重复合并。

### 4.6 合并后清理

```bash
git switch main
git pull --rebase
git branch -d feat/xxx              # 删除已合并的本地分支
git push origin --delete feat/xxx   # 平台没自动删远程分支时
```

## 5. fork 工作流

给别人的仓库贡献代码、或没有目标仓库写权限时使用：先把仓库 fork 到自己账号，再在自己的副本上开分支。

```bash
# 网页上点 Fork，然后克隆自己的副本
git clone git@github.com:you/repo.git
cd repo

# 把原仓库加为 upstream，方便同步
git remote add upstream git@github.com:owner/repo.git

git switch -c fix/xxx
# 修改、提交、推送
git push -u origin fix/xxx
```

然后在**自己 fork 的页面**发起 PR：`base` 选 `owner/repo` 的 `main`，`compare` 选你的 `fix/xxx`。

之后同步上游：

```bash
git fetch upstream
git switch main
git merge upstream/main    # 或 git rebase upstream/main
git push origin main
```

## 注意事项

- **PR 里混进无关提交**：分支基于最新 `main` 开，不要在旧分支上继续改动。
- **push 后 PR 没更新**：确认推的是 PR 的 head 分支；fork 场景确认推到自己的 fork，而不是 `upstream`。
