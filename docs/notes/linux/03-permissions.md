---
date: '2026-12-26'
---

# 03 权限与用户

<ArticleMetadata />

[返回 Linux 学习笔记首页](./index.md)

> 目标：看懂 `rwx`，能改对权限，知道 `sudo` 什么时候用、SSH 密钥为什么必须 600。

## 1. 读懂 ls -l

```
-rw-r--r--  1 zhangsan lab  1234 Nov 17 10:00 notes.md
drwxr-xr-x  2 zhangsan lab  4096 Nov 17 10:00 projects
```

第一列 10 位：类型 + 三组权限（所有者 / 所属组 / 其他人）。

| 位 | 含义 |
| --- | --- |
| `-` | 普通文件（`d` 目录、`l` 软链接） |
| `rw-` | 所有者：读、写、不可执行 |
| `r--` | 所属组：只读 |
| `r--` | 其他人：只读 |

## 2. rwx 的含义

对文件：

- `r`：读取内容
- `w`：修改内容
- `x`：执行（脚本、程序）

对目录：

- `r`：列出目录内容（`ls`）
- `w`：在目录内创建/删除文件
- `x`：进入目录（`cd`）和访问其中的文件

只有 `r` 没有 `x`，`ls` 能看到名字但读不到文件详情；只有 `x` 能 `cd` 但不能 `ls`。

## 3. chmod：数字与符号

数字：`r=4, w=2, x=1`，三组相加。

| 数字 | 权限 | 常用场景 |
| --- | --- | --- |
| `644` | `rw-r--r--` | 普通文件 |
| `600` | `rw-------` | 私钥、敏感配置 |
| `755` | `rwxr-xr-x` | 可执行文件、目录 |
| `700` | `rwx------` | 私有目录 |
| `777` | `rwxrwxrwx` | 不要用 |

```bash
chmod 644 notes.md
chmod 600 ~/.ssh/id_ed25519
chmod +x run.sh
chmod u+x,g-w,o=r notes.md     # 符号写法
chmod -R 755 dir/              # 递归（慎用）
```

符号写法：`u` 所有者、`g` 所属组、`o` 其他人、`a` 全部；`+` 加、`-` 减、`=` 设定。

## 4. chown 和 chgrp

```bash
sudo chown zhangsan notes.md          # 改所有者
sudo chown zhangsan:lab notes.md      # 改所有者和所属组
sudo chown :lab notes.md              # 只改所属组
sudo chgrp lab notes.md               # 只改所属组
sudo chown -R zhangsan:lab dir/       # 递归（慎用）
```

普通用户不能把自己的文件“送”给别人，需要 `sudo`。

## 5. sudo

```bash
sudo apt update        # 以 root 执行单条命令
```

- 只在需要时使用 `sudo`；不要日常使用 root，容易产出 root 所有、自己改不了的文件。
- `exit`：退出root

## 6. SSH 密钥权限

SSH 会拒绝权限过宽的密钥：

```bash
chmod 700 ~/.ssh
chmod 600 ~/.ssh/id_ed25519
chmod 644 ~/.ssh/id_ed25519.pub
chmod 600 ~/.ssh/authorized_keys
```

看到 `Permissions 0644 for ... are too open` 就是这个原因。

## 7. 权限报错怎么查

```bash
ls -l path            # 看所有者和权限
id                    # 当前用户、组
```

`Permission denied` 常见原因：文件不属于你、目录缺 `x`、父目录不可写、用了 `/root` 或系统目录。

## 注意事项

- **用 `sudo` 跑训练脚本**：生成的文件归 root 所有，之后普通用户无法修改。
- **复制文件后权限不对**：`cp -a` 保留权限。
- **家目录（home）被改成 777**：SSH 可能直接拒绝登录，恢复为 `700`。
