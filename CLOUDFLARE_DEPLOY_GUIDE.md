# Cloudflare Pages 部署指南

## 项目信息
- **GitHub 仓库**: https://github.com/suziyea/affiliate-prelp
- **构建命令**: `npm run build:cloudflare`
- **构建输出目录**: `dist/public`

## 部署步骤

### 1. 登录 Cloudflare Pages
1. 访问 https://pages.cloudflare.com
2. 使用你的 Cloudflare 账号登录

### 2. 创建新项目
1. 点击 "Create a project"
2. 选择 "Connect to Git"
3. 授权 Cloudflare 访问你的 GitHub 账号
4. 选择仓库 `suziyea/affiliate-prelp`
5. 点击 "Begin setup"

### 3. 配置构建设置
在 "Set up builds and deployments" 页面，填写以下信息：

| 配置项 | 值 |
|--------|-----|
| **Project name** | `affiliate-prelp` |
| **Production branch** | `main` |
| **Framework preset** | `Vite` |
| **Build command** | `npm run build:cloudflare` |
| **Build output directory** | `dist/public` |
| **Root directory** | (留空，使用项目根目录) |

### 4. 环境变量（可选）
如果项目需要环境变量，在 "Environment variables" 部分添加：
- 点击 "Add variable"
- 输入变量名和值
- 点击 "Save"

### 5. 保存并部署
1. 点击 "Save and Deploy"
2. Cloudflare 会自动开始构建和部署
3. 等待构建完成（通常 1-2 分钟）

### 6. 配置 SPA 路由（重要！）
部署完成后，需要配置客户端路由：

1. 进入项目设置
2. 找到 "Functions" → "Fallback routes"（或 "Redirects"）
3. 添加以下规则：
   - **Source**: `/*`
   - **Destination**: `/index.html`
   - **Status**: `200`
4. 保存设置

### 7. 验证部署
1. 访问 Cloudflare 提供的网址（例如 `https://affiliate-prelp.pages.dev`）
2. 确认页面正常加载
3. 测试路由切换（点击导航链接）
4. 确认所有功能正常

## 后续更新

每次推送代码到 GitHub 的 `main` 分支，Cloudflare Pages 会自动：
1. 拉取最新代码
2. 执行构建命令
3. 部署到生产环境

## 自定义域名（可选）

1. 在 Cloudflare Pages 项目设置中，找到 "Custom domains"
2. 点击 "Set up a custom domain"
3. 输入你的域名
4. 按照提示配置 DNS 记录

## 故障排除

### 构建失败
- 检查构建日志，查看错误信息
- 确认 `package.json` 中的依赖完整
- 确认 `vite.config.ts` 配置正确

### 路由问题
- 确认 `_redirects` 文件存在于 `client/public/` 目录
- 确认 Cloudflare Pages 的 Fallback route 配置正确

### 静态资源加载失败
- 检查 `dist/public/assets/` 目录是否存在
- 确认构建输出目录配置正确
