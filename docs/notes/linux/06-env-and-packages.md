---
date: '2026-12-26'
---

# 06 环境变量与软件安装

<ArticleMetadata />

[返回 Linux 学习笔记首页](./index.md)

> 目标：查看并持久化环境变量，下载并安装软件；把 Python 包装进隔离环境。

## 1. 环境变量

```bash
echo $PATH                 # 可执行文件搜索路径
echo $HOME                 # 家目录
env                        # 所有环境变量
export NAME=value          # 当前 shell 及子进程生效
export PATH="$HOME/bin:$PATH"   # 加到 PATH 前面
unset NAME                 # 删除
```

变量读写：

| 写法 | 作用 |
| --- | --- |
| `NAME=value` | 赋值（等号两边不能有空格） |
| `$NAME` / `${NAME}` | 读取变量值；`${NAME}` 用于拼接，避免变量名歧义 |
| `export NAME=value` | 赋值并导出给子进程 |
| `unset NAME` | 删除变量 |

### 让变量永久生效：.bashrc

`export` 只在当前 shell 和它的子进程里有效，关掉终端就没有了。要每次打开终端都生效，写进 `~/.bashrc`：

```bash
echo 'export PATH="$HOME/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc                            # 让当前终端立刻生效
tail -n 5 ~/.bashrc                         # 确认写进去了
```

- `~/.bashrc` 是当前用户的 Bash 配置；个人变量放这里，不要改 `/etc/bash.bashrc`（系统级，影响所有用户）。
- `>>` 是追加，重复执行会写重复行；先 `grep -n 'HOME/bin' ~/.bashrc` 检查。
- `source` 是在当前 shell 重新执行文件；新开的交互式终端通常会读 `.bashrc`。
- `unset` 只删当前会话；`.bashrc` 里的那一行还在，重开终端会回来。要永久删除，编辑 `~/.bashrc` 去掉对应行。
- 不要把会阻塞的命令（如直接运行交互式程序）放进 `.bashrc`，否则每个新终端都会卡住。

## 2. 下载软件：只下载，不安装

`wget`、`curl`、`aria2c` 都只负责把文件从 URL 拉到本地，不会自动安装。

| 工具 | 适合 | 常用写法 |
| --- | --- | --- |
| `wget` | 普通 HTTP/HTTPS/FTP、断点续传、递归抓取 | `wget -c URL` |
| `curl` | 调 API、看响应头、POST 上传、多协议 | `curl -L -O URL` |
| `aria2c` | 大文件、多连接、多镜像、磁力/BT | `aria2c -x 16 -s 16 URL` |

### wget

```bash
wget URL                          # 下载到当前目录，保留远程文件名
wget -O model.pt URL              # 指定保存文件名
wget -c URL                       # 断点续传
wget -P ~/Downloads URL           # 指定保存目录
```

### curl

```bash
curl -L -O URL                    # 跟随重定向，用远程文件名保存
curl -L -o model.pt URL           # 指定保存文件名
curl -C - -O URL                  # 断点续传
```

### aria2c

```bash
sudo apt install aria2                      # 先装工具；aria2c 是命令名
aria2c -c URL                               # 断点续传
aria2c -d ~/Downloads -o model.pt URL       # 指定保存路径和文件名
```

## 3. apt：系统软件

```bash
sudo apt update                 # 更新软件列表（安装软件前先做）
sudo apt install -y package     # 安装
sudo apt remove package         # 卸载（保留配置）
sudo apt purge package          # 连配置一起删
sudo apt autoremove             # 清理不再需要的依赖
apt search keyword              # 搜索
apt list --installed | grep xxx
```

## 4. 环境隔离：别把包装进系统 Python

Ubuntu 的系统 Python 在 `/usr/bin/python3`，apt 和其他系统工具依赖它。直接 `sudo pip install` 会写进系统目录，可能和 apt 包冲突，严重的会让系统工具起不来。

`apt` 管系统包（如 `python3-venv`），`pip` 管当前 Python 环境里的包；不要用 `sudo pip` 代替 `apt`，也不要用 `apt` 装项目依赖。

## 注意事项

- **`export` 只对当前会话生效**：重开终端就没了；要永久生效写 `~/.bashrc`，改完 `source ~/.bashrc`。
- **`unset` 不会改 `.bashrc`**：它只删当前会话；永久删除要编辑文件。
- **不要 `sudo pip install`**：会污染系统 Python；用 venv 或 conda，装完用 `which python` 确认解释器。
- **`.bashrc` 里别放阻塞命令**：每个新终端都会执行，卡住会很难受。