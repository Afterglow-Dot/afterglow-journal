---
date: '2026-12-26'
---

# 05 远程连接与 tmux

<ArticleMetadata />

[返回 Linux 学习笔记首页](./index.md)

> 目标：安全登录服务器、可靠传数据、断线不丢实验。

## 1. SSH 登录

```bash
ssh user@192.168.1.10               # 基本
ssh -p 2222 user@host               # 非默认端口
ssh -i ~/.ssh/id_ed25519 user@host  #指定私钥登录
ssh -v user@host                    # 调试连接问题
```

### 配置别名（推荐）

编辑 `~/.ssh/config`：

```
Host gpu
    HostName 192.168.1.10
    User zhangsan
    Port 22
    IdentityFile ~/.ssh/id_ed25519
```

之后直接 `ssh gpu`。

### 密钥登录

```bash
ssh-keygen -t ed25519 -C "you@example.com"   # 一路回车
ssh-copy-id user@host                        # 把公钥装到服务器
ssh user@host                                # 应免密登录
```

没有 `ssh-copy-id` 时，手动把本地 `~/.ssh/id_ed25519.pub` 的内容追加到服务器的 `~/.ssh/authorized_keys`。

权限要求（否则 SSH 拒绝）：

```bash
chmod 700 ~/.ssh
chmod 600 ~/.ssh/id_ed25519
chmod 600 ~/.ssh/authorized_keys
```

## 2. scp：简单拷贝

```bash
scp file.txt user@host:/data/           # 本地（当前文件夹） → 远端
scp -r results/ user@host:/data/        # 目录
scp user@host:/data/model.pt .          # 远端 → 本地（当前文件夹）
scp -P 2222 file.txt user@host:/data/   # 注意端口用大写 -P
```

`scp` 简单但不支持断点续传和增量同步，大目录用 `rsync`。

## 3. rsync：增量同步

```bash
rsync -avhP data/ user@host:/data/project/                          # 同步目录内容
rsync -avhP --exclude='*.pt' --exclude='runs/' ./ user@host:~/project/
rsync -avhP --dry-run --delete ./ user@host:~/project/              # 先预演
rsync -avhP -e "ssh -p 2222" ./ user@host:~/project/                # 非默认端口
```

参数：`-a` 归档（保留权限/时间/链接）、`-v` 详细、`-h` 人类可读、`-P` 进度 + 断点续传、`-z` 压缩（慢网络有用）。

`--partial`：断点续传。如果传输中途网络断开，已经下载了一半的文件会被保留。下次再运行同样的命令时，rsync 会接着没下完的地方继续传，而不是从头再来。

`--info=progress2`：显示总体的全局进度条（包含总进度百分比、已传输大小、当前传输速度等）。如果不加这个，rsync 默认是静默的；如果加`-P`，则会按单个文件显示进度；而 `progress2` 是看整体进度，对大文件夹非常友好。

**尾斜杠是关键**：

- `rsync -a src/ host:dest/` → 把 `src` 里的**内容**放进 `dest`
- `rsync -a src host:dest/` → 在 `dest` 下创建 `src` 目录

`--delete` 会删除目标端多余文件，务必先预演 `--dry-run` 看清楚。

## 4. tmux：会话保持

```bash
sudo apt install tmux
tmux new -s work          # 新建名为 work 的会话
tmux ls                   # 列出会话
tmux attach -t work       # 重新连接
tmux kill-session -t work # 结束会话
```

默认前缀 `Ctrl+b`，按下后松开再按：

| 按键 | 作用 |
| --- | --- |
| `d` | detach，断开但会话继续跑 |
| `c` | 新建窗口 |
| `n` / `p` | 下一个 / 上一个窗口 |
| `%` | 左右分屏 |
| `"` | 上下分屏 |
| 方向键 | 切换窗格 |
| `z` | 当前窗格最大化/还原 |
| `[` | 进入滚动模式（`q` 退出） |
| `,` | 重命名窗口 |

滚轮默认不能滚，可在 `~/.tmux.conf` 加 `set -g mouse on`，或按 `Ctrl+b [` 后用方向键/PageUp。

断线重连：

```bash
ssh gpu
tmux attach -t work
```

## 注意事项

- **`Permission denied (publickey)`**：公钥没装、权限太宽、用户名/端口错。
- **`Connection refused`**：端口错、服务没开、防火墙/安全组拦截。
- **rsync 尾斜杠搞反**：多出一层目录。
- **`--delete` 删了目标端文件**：先预演 `--dry-run`，重要目录先备份。
