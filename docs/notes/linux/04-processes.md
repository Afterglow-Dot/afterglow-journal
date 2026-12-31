---
date: '2026-12-26'
---

# 04 进程与系统资源

<ArticleMetadata />

[返回 Linux 学习笔记首页](./index.md)

> 目标：知道程序在不在跑、卡在哪、为什么磁盘满了，以及怎么安全地停止进程。

## 1. 看进程：ps

```bash
ps aux                         # 所有进程（BSD 风格）
ps -ef                         # 所有进程（System V 风格）
```

## 2. 实时监控：top / htop

```bash
top            # 自带；P 按 CPU 排序，M 按内存，q 退出
htop           # 更友好（sudo apt install htop）
```

## 3. 结束进程：kill

```bash
kill <pid>             # 默认 TERM(15)
kill -9 <pid>          # KILL，强杀，进程无法清理
```

原则：先 `kill`，等几秒，确认还在，再 `kill -9`。强杀可能留下损坏的 checkpoint/日志。

## 4. 前后台与长任务

```bash
python train.py                 # 前台，Ctrl+C 中断
python train.py &               # 后台，终端关了会收到 HUP
```

## 5. 磁盘：df 与 du

```bash
df -h                 # 各分区使用率
df -i                 # inode 使用率（小文件太多会满）
du -sh *              # 当前目录下每项总大小
```

## 6. 内存与负载

```bash
free -h               # 内存和 swap
uptime                # 运行时间 + 负载
```

`free` 的 `available` 才是真正可用；`buff/cache` 是可回收的缓存，不用紧张。

## 注意事项

- **`kill -9` 当习惯**：可能留下写了一半的文件；先 TERM。
- **关终端后任务没了**：没用 `nohup`/`tmux`，进程收到 SIGHUP。
- **`df` 没满但写不进去**：可能是 inode 满（`df -i`）或配额（`quota -s`）。
