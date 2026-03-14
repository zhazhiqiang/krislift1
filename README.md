# 克里斯机械官网 Krislift

专业的电动托盘车配件制造商企业官网。

## 🌐 网站地址

- 前台：https://krislift.com
- 后台：https://krislift.com/admin/login

## 🔐 后台账号

- 用户名：`admin`
- 密码：`admin123`

## 📦 技术栈

- **前端框架**: Next.js 16 (App Router)
- **UI 库**: React 19 + shadcn/ui
- **样式**: Tailwind CSS 4
- **语言**: TypeScript
- **数据库**: Supabase (PostgreSQL)

## 🚀 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 配置环境变量

创建 `.env.local` 文件：

```env
# Supabase 配置
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# 网站配置
NEXT_PUBLIC_SITE_URL=https://krislift.com
NEXT_PUBLIC_SITE_NAME=克里斯机械
```

### 3. 启动开发服务器

```bash
pnpm dev
```

访问 http://localhost:5000

### 4. 构建生产版本

```bash
pnpm build
pnpm start
```

## 📁 项目结构

```
├── src/
│   ├── app/                 # 页面路由
│   │   ├── admin/           # 后台管理
│   │   ├── api/             # API 接口
│   │   ├── contact/         # 联系我们
│   │   ├── news/            # 新闻中心
│   │   └── products/        # 产品介绍
│   ├── components/          # 组件
│   │   └── ui/              # UI 组件
│   ├── hooks/               # 自定义 Hooks
│   ├── lib/                 # 工具函数
│   └── storage/             # 数据库
├── public/                  # 静态资源
├── deploy/                  # 部署脚本
└── scripts/                 # 构建脚本
```

## 📖 详细文档

- [部署指南](./deploy/README.md)
- [一键部署脚本](./deploy/deploy.sh)

## 📄 License

Copyright © 2024 克里斯机械 Krislift. All rights reserved.
