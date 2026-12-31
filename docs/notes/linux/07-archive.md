---
date: '2026-12-26'
---

# 07 压缩与打包

<ArticleMetadata />

[返回 Linux 学习笔记首页](./index.md)

> 目标：打包结果、传大文件。

## 1. tar：最常用的归档

```bash
tar -czf results.tar.gz results/       # 打包并 gzip 压缩
tar -xzf results.tar.gz                # 解压到当前目录
tar -tzf results.tar.gz                # 只看内容，不解压
tar -xzf results.tar.gz -C /data/out   # 解压到指定目录
```

参数记法：`-c` 创建、`-x` 解压、`-t` 列表、`-z` gzip、`-f` 文件名、`-v` 显示过程、`-C` 切换目录。

## 2. zip 与 unzip

```bash
zip -r results.zip results/
unzip results.zip
unzip -l results.zip              # 列表
unzip results.zip -d /data/out    # 指定目录
unzip -o results.zip              # 覆盖已有文件
```

## 注意事项

- **解压到当前目录**：压缩包里若有顶层目录会生成一堆文件；先用 `tar -tzf` 看结构，或 `-C` 到目标目录。
- **`-f` 位置**：`tar -czf` 后面必须跟文件名；写成 `tar -cz file.tar.gz` 会出错。
- **重复压缩**：对 `.gz` 再 `gzip` 得到 `.gz.gz`，先确认后缀。
- **磁盘不够**：解压大包前用 `df -h` 看剩余空间，压缩包大小 ≠ 解压后大小。
