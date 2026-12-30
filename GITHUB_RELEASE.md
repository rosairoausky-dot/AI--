# 使用 GitHub Desktop 手动上传

目标仓库：https://github.com/rosairoausky-dot/AI--

本轮只准备本地文件，未提交、推送或发布。

## 本机仓库状态（2026-12-30）

`C:\Users\zlw\Documents\GitHub\AI--` 的远端配置正确，也有 `origin/main`，但本地 `main` 尚无有效 HEAD，目录起初只有 `.git`。本轮把交付文件复制到这里供查看，没有修改 Git 元数据。

## 推荐上传步骤

1. GitHub Desktop 选择 `File → Clone repository → URL`，填入上述仓库地址。选择一个新目录，例如 `C:\Users\zlw\Documents\GitHub\AI--publish`，先完整克隆现有远端历史。
2. 在新克隆目录中，用本次交付文件替换同名文件：`outputs/world-model-talent-map.html`、`work/world-model-talent-map-expanded.html`、`work/check-html.cjs`、`work/render-expanded.cjs`、`README.md`、`GITHUB_RELEASE.md`、`RESEARCH_UPDATE_2026-12-30.md`。`skills/world-model-research/` 如远端已有，保留或按需对比后复制。保留其他远端文件，尤其是部署配置；不要复制 `.git` 或 `work/.git-meta`。
3. 回到 Desktop 的 `Changes`，逐项查看差异。建议提交标题：`Update world model research and social sources 2026-12-30`。
4. 点击 `Commit to main`，再点击 `Push origin`。这两步由你手动执行。
5. 已启用 GitHub Pages 时，等待部署完成，再打开 README 顶部在线地址确认更新日期。未启用时在仓库 `Settings → Pages` 选择 `main` 和根目录。

如果 Desktop 当前打开的是其他已正常克隆的同一远端仓库，也可直接将上述文件复制到该仓库，查看 Changes 后提交。无需创建仓库或强制推送。

## 本地校验

在项目根目录运行：

```powershell
node work/check-html.cjs work/world-model-talent-map-expanded.html
node work/render-expanded.cjs
```

独立网页可直接用浏览器打开。备注和颜色保存在各访问者当前浏览器，不随 GitHub 上传而共享。
