# 方寸站发版流程（hxl888.github.io）

## 曾踩坑（必读）

**现象**：改了首页、提交并「部署」后，线上仍是旧页（例如作品未新开标签）。

**根因**：GitHub Pages 的发布源是 **`gh-pages` 分支**，不是 `master`。

- 仓库 Pages 配置：`source.branch = gh-pages`，`path = /`
- 线上站点：https://hxl888.github.io/
- 只把 `dist` 推到 `master` → **线上不会更新**（看起来像发版成功，实际用户仍看旧包）

核对是否生效：

```bash
gh api repos/hxl888/hxl888.github.io/pages   # 看 source.branch / status
curl -sL 'https://hxl888.github.io/' | rg '你刚改的特征字符串'
```

`status` 为 `building` 时稍等；变为 `built` 后再用 curl / 强制刷新浏览器验收。

---

## 分支分工

| 分支 | 用途 |
|------|------|
| `dev` | 源码日常开发、提交、推远程 |
| `gh-pages` | **唯一** GitHub Pages 静态产物分支（由 `dist` 强制覆盖） |
| `master` | 历史产物分支；**不要当线上发布源** |

源码在 `dev`；`gh-pages` 上只有构建结果，不要在上面改业务代码。

---

## 标准发版步骤

在仓库根目录执行。

### 1. 源码提交并推到 `dev`

```bash
git status
git add <改动的源码文件>
# 本仓有 gitmoji prepare-commit-msg，无 TTY 时可用：
script -q /dev/null git commit -m "$(cat <<'EOF'
:lipstick: 简短说明

EOF
)"
git push origin HEAD    # 当前应在 dev
```

### 2. 构建

```bash
npm run build
# 产物在 dist/；确认关键改动已进 dist（可 rg 特征字符串）
```

### 3. 发布到 GitHub Pages（推 `gh-pages`）

**推荐**（与 `test.sh` 一致）：

```bash
cd dist
rm -rf .git
git init
git add -A
script -q /dev/null git commit -m 'deploy'
git push -f git@github.com:hxl888/hxl888.github.io.git HEAD:gh-pages
cd ..
```

或一键：

```bash
./test.sh
```

注意：`test.sh` 末尾还会 `scp` 到服务器 `188.131.134.233`；SSH 不通时 scp 会超时失败，**不影响** GitHub Pages 是否已更新，但服务器镜像会落后。

可选：`npm run deploy`（`ghpages.js` → `gh-pages` 包发布 `dist`），效果同样应落在 `gh-pages` 分支。

### 4. 验收

```bash
gh api repos/hxl888/hxl888.github.io/pages   # status: built
curl -sI 'https://hxl888.github.io/' | rg -i 'last-modified'
curl -sL 'https://hxl888.github.io/' | rg '特征字符串'
```

浏览器：**强制刷新**（Cmd+Shift+R），再点功能验收。CDN `max-age=600`，偶发需等一两分钟。

---

## 禁止 / 易错

- ❌ 只 `git push origin master` 或只把 `dist` 推到 `master` 就当发版完成  
- ❌ 改完源码不 `npm run build` 就推旧 `dist`  
- ❌ 用「线上看起来像更新了」代替 curl / 特征字符串核对  
- ✅ 发版目标分支永远是 **`gh-pages`**

---

## 相关文件

- `test.sh` — 构建 + 推 `HEAD:gh-pages` +（可选）scp 服务器  
- `ghpages.js` / `npm run deploy` — 用 gh-pages 包发 `dist`  
- `package.json` — `build` / `deploy` 脚本  
- 源码首页：`docs/.vuepress/components/HxHome.vue`
