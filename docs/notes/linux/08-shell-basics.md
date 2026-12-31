---
date: '2026-12-26'
---

# 08 Shell 脚本基础

<ArticleMetadata />

[返回 Linux 学习笔记首页](./index.md)

> 目标：把重复的命令写成脚本，批量跑实验、整理结果，且出错时能及时发现。

## 1. 第一个脚本

```bash
#!/usr/bin/env bash
# hello.sh
echo "Hello, $USER"
```

```bash
chmod +x hello.sh
./hello.sh
bash hello.sh        # 不依赖执行权限
```

第一行 shebang 指定解释器；`/usr/bin/env bash` 比 `/bin/bash` 更可移植。

## 2. 变量与引号

```bash
name="zhangsan"
echo "$name"
echo "${name}_notes"      # 拼接时用花括号界定变量名
count=3                   # 等号两边不能有空格
echo $((count + 1))       # 算术
files=(a.txt b.txt)       # 数组
echo "${files[0]}" "${files[@]}" "${#files[@]}"
```

引号规则：

- `"$var"`：保留为单个参数，变量展开 —— **默认这么写**。
- `'$var'`：原样输出，不展开。
- 不加引号：会分词和通配符展开，文件名带空格时出错。

## 3. 参数

```bash
#!/usr/bin/env bash
echo "脚本名: $0"
echo "参数个数: $#"
echo "全部参数: $@"
echo "第一个: $1"
```

```bash
if [ $# -lt 1 ]; then
  echo "用法: $0 <seed>" >&2
  exit 1
fi
seed=$1
```

`"$@"` 保留每个参数边界；`"$*"` 会拼成一个字符串。`shift` 左移参数。

## 4. 条件判断

```bash
if [ -f "$file" ]; then
  echo "文件存在"
elif [ -d "$file" ]; then
  echo "是目录"
else
  echo "不存在"
fi
```

常用测试：

| 写法 | 含义 |
| --- | --- |
| `-f` / `-d` / `-e` | 文件 / 目录 / 存在 |
| `-z "$s"` / `-n "$s"` | 字符串为空 / 非空 |
| `"$a" = "$b"` | 字符串相等（`!=` 不等） |
| `$a -eq $b` | 整数相等（`-ne -lt -le -gt -ge`） |
| `-x` / `-r` / `-w` | 可执行 / 可读 / 可写 |

`[` 是命令，**方括号两边必须有空格**；字符串比较用 `=`，数字比较用 `-eq`。bash 可用 `[[ ... ]]`，支持 `&&`、`||`、正则 `=~`。

## 5. 循环

```bash
for seed in 1 2 3; do
  echo "seed=$seed"
done

for f in *.log; do
  echo "处理 $f"
done

while read -r line; do
  echo "$line"
done < input.txt

for i in {1..5}; do echo "$i"; done          # bash 花括号展开
for ((i=0; i<3; i++)); do echo "$i"; done    # C 风格
```

读文件按行处理时用 `while read -r`，不要 `for line in $(cat file)`（按空格分词，且大文件慢）。

## 6. 函数

```bash
log() {
  echo "[$(date '+%F %T')] $*"
}

run_seed() {
  local seed=$1
  log "start seed=$seed"
  python train.py --seed "$seed"
}

run_seed 1
```

`local` 限定函数内变量；函数返回值用 `return`（0-255）或 `echo` 输出。

## 7. 健壮性：set 与 trap

```bash
#!/usr/bin/env bash
set -euo pipefail
```

- `-e`：命令失败立即退出（注意在 `if`/`||` 中的命令不受影响）。
- `-u`：使用未定义变量报错。
- `-o pipefail`：管道中任一环失败即整体失败。
- `-x`：打印执行的命令，调试用（`bash -x script.sh`）。

清理临时文件：

```bash
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
```

## 8. 一个完整例子：批量跑实验

```bash
#!/usr/bin/env bash
set -euo pipefail

SEEDS=(1 2 3)
OUT="runs/$(date '+%Y%m%d_%H%M%S')"
mkdir -p "$OUT"

for seed in "${SEEDS[@]}"; do
  echo "[$(date '+%F %T')] seed=$seed"
  python train.py --seed "$seed" > "$OUT/seed_${seed}.log" 2>&1
done

echo "done: $OUT"
```

要点：数组加引号展开、输出目录带时间戳、每个 seed 独立日志、失败即停。

## 9. 调试

```bash
bash -n script.sh        # 只做语法检查
bash -x script.sh        # 逐行打印
shellcheck script.sh     # 静态检查（sudo apt install shellcheck）
```

## 10. Windows 换行问题（CRLF）

在 Windows 编辑后传到 Linux，可能报：

```
bash: ./run.sh: /usr/bin/env: bad interpreter: No such file or directory
```

因为文件是 CRLF 换行。修复：

```bash
sed -i 's/\r$//' run.sh
# 或
dos2unix run.sh
```

编辑器里把换行符设为 LF 可避免。

## 注意事项

- **变量不加引号**：路径含空格时命令拆成多个参数。
- **`[ $a = $b ]` 且变量为空**：变成 `[ = ]` 语法错误；写成 `[ "$a" = "$b" ]`。
- **`cd` 失败还继续删文件**：`cd "$dir" || exit 1`，或 `set -e`。
- **`rm -rf "$DIR"/` 且 DIR 为空**：灾难；脚本里先判断非空、路径绝对且符合预期。
- **`set -e` 下 `grep` 无匹配**：`grep` 返回 1 导致脚本退出；用 `grep ... || true` 或放进 `if`。
- **`for f in $(ls)`**：文件名含空格/换行会出错；用 `for f in ./*` 或 `find -print0`。
