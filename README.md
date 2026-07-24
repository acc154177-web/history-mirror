# 以史为鉴

用户描述人生困境，系统从经过核验的历史困境案例中找到一个主历史镜像和两个旁证，分析古人的处境、选择、结果与代价，再转化为今天可执行的行动。

## 技术栈

- **框架**：Next.js 16（App Router + Turbopack）
- **语言**：TypeScript 5
- **样式**：Tailwind CSS v4（CSS-first 配置）
- **Lint**：ESLint 9 + eslint-config-next

## 环境要求

- Node.js ≥ 20.9
- npm ≥ 10

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 启动生产服务器
npm start

# Lint 检查
npm run lint
```

开发服务器默认运行在 http://localhost:3000。

### npm 源说明

项目默认使用 npm 官方源（registry.npmjs.org）。如果中国大陆本地安装过慢，可临时指定镜像源：

```bash
npm install --registry=https://registry.npmmirror.com
```

不要将镜像配置写入项目 `.npmrc` 并提交，以免影响其他协作环境。

## 目录结构

```
history-mirror/
├── app/                  # Next.js App Router（页面、布局、路由）
│   ├── api/              # 服务端 API 路由（预留）
│   ├── layout.tsx        # 根布局
│   ├── page.tsx          # 首页
│   └── globals.css       # 全局样式
├── components/           # React 组件（预留）
├── lib/                  # 匹配逻辑与工具函数（预留）
├── cases/                # 历史困境案例库（预留）
├── public/               # 静态资源
├── .env.example          # 环境变量模板
├── .gitignore
├── next.config.ts        # Next.js 配置
├── tsconfig.json         # TypeScript 配置
├── postcss.config.mjs    # PostCSS 配置（Tailwind）
├── eslint.config.mjs     # ESLint 配置
└── package.json
```

## 版本管理

- 当前仓库为私有仓库
- 每个经过审查的功能阶段对应一次 Git 提交
- 环境变量通过 `.env.local` 管理，切勿提交真实密钥

## 相关文档

- [PROJECT_BRIEF.md](./PROJECT_BRIEF.md) — 产品定位与已确定决策
- [ARCHITECTURE.md](./ARCHITECTURE.md) — 技术架构与数据流
- [PROJECT_STATUS.md](./PROJECT_STATUS.md) — 当前阶段与进展
