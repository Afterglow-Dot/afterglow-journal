---
date: '2026-12-26'
---

# 01 配置与初始化

<ArticleMetadata />

[返回 Git 学习笔记首页](./index.md)

> 目标：安装 Git、配置身份、能创建或克隆一个仓库。

## 1. 检查版本

```bash
git --version
```

- Windows 安装 [Git for Windows](https://git-scm.com/download/win)，自带 **Git Bash**。
- 验证安装位置：`where git`（PowerShell）或 `which git`（Git Bash）。

## 2. 配置身份（只需一次）

提交记录会写入作者信息，必须配置：

```bash
git config --global user.name "Zhang San"
git config --global user.email "zhangsan@example.com"
git config --global init.defaultBranch main             # 新仓库默认分支名为main
```

- 邮箱建议与 GitHub / GitLab 账号一致，否则提交不会关联到你的信息。
- 只想对某个仓库用另一个身份：去掉 `--global`，在仓库目录里执行（写入 `.git/config`）。

## 3. 查看、修改、删除配置

```bash
git config --list                          # 所有配置
git config --list --show-origin            # 带配置文件来源
git config --global --list                 # 只看全局
git config user.email                      # 查单个
git config --global --unset user.email     # 删除
git config --global --edit                 # 用编辑器改（Linux系统）
```

优先级（高 → 低）：命令行 `-c` > 仓库 `.git/config`（`--local`）> 用户 `~/.gitconfig`（`--global`）> 系统级（`--system`）。

Windows 全局配置文件位置：`C:\Users\<用户名>\.gitconfig`。

## 4. 创建仓库：git init

```bash
mkdir my-project
cd my-project
git init
```

- 生成隐藏目录 `.git/`，版本历史都在里面；**不要手动修改它**。
- 指定分支名：

```bash
git init -b main
```

- 在指定目录初始化：`git init my-project`

## 5. 克隆仓库：git clone

```bash
git clone https://github.com/user/repo.git          # 克隆到 repo/ 目录
git clone https://github.com/user/repo.git my-dir   # 指定本地目录名
git clone --depth 1 <url>                           # 只取最近 1 次提交（省流量）
git clone -b dev <url>                              # 只克隆 dev 分支
git clone --recurse-submodules <url>                # 连同子模块（进阶）
```

克隆会自动：下载历史 → 建立 `origin` 远程 → 检出默认分支。

## 6. 帮助

```bash
git help commit          # 打开完整手册
git commit -h            # 快速查看常用参数
git help -a              # 列出所有命令
```

## 注意事项

- **`fatal: not a git repository`**：当前目录不是仓库，`cd` 到仓库根目录，或先 `git init`。
- **提交作者邮箱写错**：改配置后只影响新提交；未推送的旧提交可用 `git commit --amend --reset-author` 修正（进阶）。
- **`git init` 嵌套**：不要在已有仓库的子目录里再 `git init`，会产生嵌套仓库，容易混乱。
