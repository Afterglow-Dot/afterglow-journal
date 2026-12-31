---
date: '2026-12-26'
---

# 02 暂存与提交

<ArticleMetadata />

[返回 Git 学习笔记首页](./index.md)

> 目标：理解三个区域，熟练完成“改文件 → 暂存 → 提交”，并会用 `.gitignore` 排除不该入库的文件。

## 1. 三个区域

```
工作区（编辑中的文件）
   │  git add
   ▼
暂存区（下次提交的快照）
   │  git commit
   ▼
版本库（历史提交）
```

- **工作区**：磁盘上看到的文件。
- **暂存区**：`git add` 后进入，决定“下一次提交包含什么”。
- **版本库**：`git commit` 后形成的历史。

关键：**提交的是暂存区，不是工作区**，所以可以只提交一部分修改。

- `git restore`：把文件从暂存区/版本库恢复到工作区。
- `git reset`：撤销提交，并可选回退暂存区/工作区。

## 2. 看状态：git status

```bash
git status            # 详细版：带提示语和“下一步该做什么”
git status --short    # 短格式，-s 是它的缩写，完全等价
git status -sb        # 短格式 + 当前分支与领先/落后信息
git status --short --untracked-files=all   # 未跟踪目录展开成具体文件
```

日常更爱用 `--short`：

- **一屏看完**。改动十几个文件时，详细版要翻好几屏，容易漏看。
- **只有数据**。每行就是 `XY 文件`，没有空行和提示句，方便复制到 issue、聊天记录，或在脚本里解析。

短格式两列：`XY 文件`，X = 暂存区相对 HEAD，Y = 工作区相对暂存区。

| 输出 | 含义 |
| --- | --- |
| `?? file` | 未跟踪 |
| ` M file` | 工作区改了，未暂存 |
| `M  file` | 已暂存 |
| `MM file` | 暂存后又改了 |
| `A  file` | 新文件已暂存 |
| `D  file` | 已暂存删除 |
| `R  old -> new` | 重命名 |

`MM` 是最值得留意的一行：说明 `add` 之后又改了文件，提交上去的将是**旧的那一版**。

`--short` 只是“看”，提交前还要用 `git diff` / `git diff --staged` 看内容、`git diff --check` 查空白和冲突标记残留（见 [03 历史与差异](03-log-diff.md)）。

## 3. 暂存：git add

```bash
git add file1.txt dir/            # 指定文件/目录
git add .                         # 当前目录及子目录的所有变化
git add -A                        # 整个仓库：新增 + 修改 + 删除
```

- `git add .` 只作用于当前目录，在仓库根目录执行才是全仓库。
- `.gitignore` 只对**未跟踪**文件生效；已跟踪文件要先 `git rm --cached`。

## 4. 提交：git commit

```bash
git commit -m "feat: 添加数据预处理脚本"
```

### 提交信息怎么写

```
<type>: <简短说明，≤50 字符>
```

常用 type：`feat` 新功能、`fix` 修复、`docs` 文档、`refactor` 重构、`test` 测试、`chore` 杂务。

- 一次提交只做一件事，方便回滚和 review。

## 5. 忽略文件：.gitignore

在仓库根目录建 `.gitignore`：

```gitignore

# 所有 .log
*.log

# 任意层级的 build 目录
build/

# 只忽略根目录下的 tmp
/tmp/

# 取消忽略
!important.log

# 任意层级的 cache
**/cache/
```

规则要点：

- 从上到下匹配，后面的 `!` 可以覆盖前面的忽略。
- 目录写 `dir/`，否则同名文件也会被匹配。
- 已被跟踪的文件不受影响。

### 让已跟踪文件取消跟踪

```bash
git rm --cached secrets.env   # 从版本库移除，保留本地文件
git rm --cached -r data/      # 目录
git commit -m "chore: 停止跟踪敏感文件"
```

检查某文件为何被忽略：

```bash
git check-ignore -v data/train.csv
```

## 注意事项

- `git status --short` 里出现 `MM`：`add` 之后又改过，提交上去的是旧版本，要么重新 `add`，要么先 `git diff` 确认。
- `.gitignore` 写了却没生效：文件已被跟踪，用 `git rm --cached`；或规则被后面的 `!` 覆盖，用 `git check-ignore -v` 排查。
