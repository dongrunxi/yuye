# 协作约定

本项目允许多个对话/任务并行开发。以下 Git 分支与工作树流程是强制规则：所有修改都必须从最新 `main` 的独立分支和工作树开始，禁止直接在主分支上修改代码。

## 1. 主分支保护

- `main` 是唯一的集成分支；主工作树（仓库根目录）只用于同步、合并、查看和预览，不得直接编辑受版本控制的文件或在 `main` 上直接提交。
- `main` 只接受从已测试的功能分支合并进来的提交。合并必须串行进行，一次只合并一个分支。
- 如果主工作树存在未提交改动，不要自行 `stash`、覆盖或清理；先确认这些改动属于哪个任务，并告知用户。
- 不要在主工作树运行会改动已跟踪文件的构建、格式化或自动修复命令；这些操作都在自己的功能工作树中完成。

## 2. 每个对话开始前：创建独立分支和工作树

1. 开始任何修改前，先确认主工作树位于最新 `main` 且工作区干净：
   ```bash
   git switch main
   git status --short
   # 如果项目配置了远端：
   git fetch origin
   git merge --ff-only origin/main
   ```
2. 每个新对话/新任务都从 `main` 创建自己的独立分支和工作树。不同对话不得共用分支或工作树：
   ```bash
   git worktree add -b <type>/<topic> ../neon-rain-city-worktrees/<type>-<topic> main
   ```
   - `<type>` 使用 `feat`、`fix`、`docs`、`refactor`、`chore` 或 `test` 之一。
   - `<topic>` 使用简短英文或拼音 slug；工作树目录名要把分支名中的 `/` 替换成 `-`。
   - 工作树统一放在仓库同级的 `neon-rain-city-worktrees/` 目录，不得创建在主工作树内部；目录名和分支名都不能与他人重复。
   - 如果当前对话本来就是从某个已有功能工作树继续的，就直接在该工作树中工作，不要重复创建。
3. 进入工作树后再开始修改：
   ```bash
   cd ../neon-rain-city-worktrees/<type>-<topic>
   ```
   新工作树首次构建前运行 `npm ci`；不要跨工作树共享、复制或软链接 `node_modules`。
4. 开始工作前可用 `git worktree list` 确认自己所在的分支和工作树；禁止在别人的工作树中切换分支或编辑文件。

## 3. 在功能工作树中修改、测试和提交

- 所有文件修改、构建、测试、提交都在自己的功能工作树和分支中完成。
- 测试要求：
  - 改动源码、页面或样式时，先运行 `npm run build`，确认 `dist/app.js` 与 `dist/admin.js` 已更新；实际打开受影响的页面验证，UI 改动同时检查桌面和窄屏，并确认控制台无报错。
  - 改动仅涉及文档时，检查 Markdown 结构、链接和命令是否有效。
  - 测试未通过不得合并。
- 需要启动本地服务时，每个工作树使用独立端口，例如 `PORT=5180 npm start`（PowerShell：`$env:PORT=5180; npm start`），不得占用其他工作树或主工作树正在使用的端口。
- 每个完整改动完成后立即在该分支提交一次；提交信息使用中文，简要说明本次修改内容：
  ```bash
  git status --short
  git add -A
  git commit -m "中文简述本次修改"
  ```
- 不要提交 `node_modules/`、`_qa/` 等本地临时目录（见 `.gitignore`）。
- 不要改写已经合并到 `main` 的历史；功能分支中优先使用新的提交追加修正，不要用 `git commit --amend`、`git rebase` 或强制推送篡改他人可见的历史。

## 4. 合并回主分支

1. 在自己的功能工作树中确认全部改动已提交、工作区干净、测试通过：
   ```bash
   git status --short
   git log --oneline main..HEAD
   ```
2. 合并前先让功能分支包含最新的 `main`；如果主分支已有其他任务合并进来，必须同步、解决冲突并在本工作树重新测试：
   ```bash
   git merge main
   ```
   - 如果项目配置了远端，先在主工作树执行 `git fetch origin`，用 `git merge --ff-only origin/main` 把本地 `main` 更新到最新，再回到功能工作树执行 `git merge main`。
   - 冲突只能在自己的功能工作树中解决；不要在 `main` 主工作树中直接改文件解决冲突。
3. 在 `main` 主工作树中串行合并，一次只合并一个分支：
   ```bash
   git switch main
   git status --short
   git fetch origin                     # 有远端时
   git merge --ff-only origin/main      # 有远端时
   git merge --no-ff <type>/<topic> -m "合并：<中文简述>"
   ```
   - 合并提交信息同样使用中文。
   - 如果主分支在合并前又前进了，先中止本次合并，回到功能工作树重新同步 `main`、重测，再重新合并。
   - 不允许在 `main` 上手工编辑文件来“修正”合并结果。
4. 每次合并完成后确认主工作树干净；涉及源码、页面或样式的修改，在主工作树做最小验证（例如启动预览检查），但不得直接在 `main` 上改文件或提交修正。

## 5. 回退与清理

- 需要回退已合并的版本时，同样从最新 `main` 创建 `fix/revert-<commit>` 分支和工作树，在该工作树中完成回退、测试后合并回 `main`；不要在 `main` 上直接修改文件，也不要重写已合并的历史。
- 合并完成后立即清理该任务的分支和工作树（确认分支已合并、工作树没有未提交修改）：
  ```bash
  git worktree remove ../neon-rain-city-worktrees/<type>-<topic>
  git branch -d <type>/<topic>
  git worktree prune
  git worktree list
  git status --short
  ```
- `git worktree remove` 因未提交内容失败时，不要直接加 `--force`；先确认如何保存这些改动。
- 分支尚未合并时 `git branch -d` 会拒绝删除；不要改用 `-D` 强行删除，除非用户明确要求放弃该分支。
- 正常完成的任务不要保留分支和工作树；清理后应只剩主工作树，且主工作树状态干净。
