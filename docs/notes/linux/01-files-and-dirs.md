---
date: '2026-12-26'
---

# 01 文件与目录

<ArticleMetadata />

[返回 Linux 学习笔记首页](./index.md)

> 目标：在服务器上不迷路，能安全地创建、复制、移动、删除和查找文件。

## 1. 我在哪：pwd 与路径

```bash
pwd                 # 当前绝对路径
cd ~                # 回到家目录（/home/用户名）
cd -                # 回到上一次所在目录
cd ..               # 上一级
cd /data/project    # 绝对路径
cd project          # 相对路径
```

- 绝对路径以 `/` 开头；相对路径从当前目录算起。
- `~` = 家目录；`.` = 当前目录；`..` = 上级目录；`-` = 上一个目录。
- 路径有空格时加引号：`cd "my data"`，或用 `\ ` 转义。
- 按 Tab 自动补全，连按两次列出候选。

## 2. 看目录：ls

```bash
ls                  # 当前目录
ls -l               # 长格式（权限、大小、时间）
ls -lh              # 大小用 K/M/G
ls -a               # 含隐藏文件（. 开头）
ls -lah             # 常用组合
ls -lt              # 按修改时间排序，新的在前
ls -lS              # 按大小排序
ls -d */            # 只列目录
```

`ls -l` 输出：

```
drwxr-xr-x  2 zhangsan lab  4096 Nov 17 10:00 projects
-rw-r--r--  1 zhangsan lab  1234 Nov 17 10:00 notes.md
```

| 字段 | 含义 |
| --- | --- |
| `d` / `-` | 目录 / 普通文件 |
| `rwxr-xr-x` | 权限（见 [03 权限与用户](03-permissions.md) ） |
| `2` | 硬链接数 |
| `zhangsan` | 所有者 |
| `lab` | 所属组 |
| `4096` | 大小（字节） |
| `Nov 17 10:00` | 修改时间 |
| `projects` | 名字 |

## 3. 文件信息：stat / file

```bash
stat notes.md        # 详细信息：大小、权限、三个时间
file data.bin        # 判断文件类型（不看扩展名）
```

## 4. 创建、复制、移动、删除

```bash
touch a.txt                     # 新建空文件 / 更新时间戳
mkdir -p data/raw/2026          # 递归建目录
cp a.txt b.txt                  # 复制文件
cp -r src/ backup/              # 递归复制目录
cp -a src/ backup/              # 保留权限、时间、链接（归档复制）
mv a.txt data/                  # 移动
mv old.txt new.txt              # 重命名
rm a.txt                        # 删除文件
rm -r dir/                      # 递归删除目录
rm -rf dir/                     # 强制递归删除，不可恢复
```

- `rm` 没有回收站。执行 `rm -rf` 前先 `ls` 确认路径。
- `cp` 默认覆盖同名文件；加 `-i` 交互确认，`-n` 不覆盖。
- `mv` 跨文件系统是“复制 + 删除”，大目录会变慢。

## 5. 链接

```bash
ln -s /data/models/bert ./bert        # 软链接（快捷方式）(ln -s 原数据 链接名)
ln notes.md notes_hard                # 硬链接（同一份数据，多个名字）(ln 原数据 链接名)
readlink -f ./bert                    # 看软链接指向的绝对路径
```

- 软链接可以指向目录、可以跨分区；原文件删了链接就断。
- 硬链接不能指向目录、不能跨分区；删除其中一个名字，数据还在。
- 相对软链接的“目标”是相对链接所在目录解析的，建议用绝对路径。

## 6. 查找：find

```bash
find . -name "*.py"                     # 当前目录下按名字
find . -type f -name "*.log"            # 只要普通文件
find /data -maxdepth 2 -type d          # 限制深度
find . -name "*.tmp" -delete            # 找到并删除
```

## 7. 通配符与花括号

| 写法 | 含义 |
| --- | --- |
| `*` | 任意多个字符（不含 `/`，默认不匹配 `.` 开头的隐藏文件） |
| `?` | 任意一个字符 |
| `[abc]` | a/b/c 中任意一个 |
| `{1..5}` | 1 2 3 4 5 |
| `{a,b}.txt` | a.txt b.txt |

## 8. 终端效率

```bash
clear / Ctrl+L       # 清屏
Ctrl+C               # 中断当前命令
Ctrl+D               # 结束输入 / 退出 shell
```

## 注意事项

- **路径含空格**：忘了引号会把一个路径拆成两个参数。
- **`rm -rf` 打错一个字符**：先 `ls` 再删；重要数据先备份。
- **`cp -r src dest` 的 dest 已存在**：会变成 `dest/src`；想合并内容用 `cp -r src/. dest/`。
- **`*` 不匹配隐藏文件**：要处理 `.` 开头文件用 `.*` 或 find。
- **`find` 范围太大**：从 `/` 开始扫会很慢，尽量限定目录和 `-maxdepth`。
