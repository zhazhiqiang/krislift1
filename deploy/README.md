# 克里斯机械官网 - 小白部署指南

## 📋 部署前准备

### 需要购买的东西

| 项目 | 推荐平台 | 价格参考 | 说明 |
|------|----------|----------|------|
| 云服务器 | 阿里云/腾讯云 | ¥100-200/年 | 2核2G内存即可 |
| 域名 | 阿里云/腾讯云 | ¥50-100/年 | krislift.com |
| SSL证书 | Let's Encrypt | 免费 | 域名HTTPS加密 |

### 服务器配置建议

```
CPU:      2核
内存:     2GB（最低1GB也行）
硬盘:     40GB
系统:     Ubuntu 22.04 LTS（推荐）
带宽:     3Mbps 以上
```

---

## 🚀 方式一：宝塔面板部署（最简单，推荐小白）

宝塔面板是一个图形化的服务器管理工具，可以像操作电脑一样管理服务器。

### 第一步：购买并连接服务器

#### 1.1 购买服务器（以阿里云为例）

1. 访问 https://www.aliyun.com
2. 注册/登录账号
3. 搜索"云服务器 ECS"
4. 选择配置：
   - 地域：离您最近的
   - 实例：2核2G
   - 镜像：Ubuntu 22.04 64位
   - 存储：40GB
   - 网络：按使用流量
   - 安全组：开放 80、443、22、5000 端口
5. 付款购买

#### 1.2 连接服务器

**Windows 用户：**
1. 下载 Xshell 或 Putty
2. 新建连接：
   - 主机：您的服务器公网IP
   - 端口：22
   - 用户名：root
   - 密码：购买时设置的密码

**Mac 用户：**
```bash
ssh root@您的服务器IP
# 输入密码
```

### 第二步：安装宝塔面板

连接服务器后，执行以下命令：

```bash
# 更新系统
apt update && apt upgrade -y

# 安装宝塔面板（Ubuntu/Debian）
wget -O install.sh https://download.bt.cn/install/install-ubuntu_6.0.sh && sudo bash install.sh ed8484bec

# 安装过程中按 y 确认
```

安装完成后会显示：
```
==================================================================
外网面板地址: https://xxx.xxx.xxx.xxx:8888/xxxxxxxx
内网面板地址: https://xxx.xxx.xxx.xxx:8888/xxxxxxxx
username: xxxxxxxx
password: xxxxxxxx
==================================================================
```

**请保存这些信息！**

### 第三步：配置宝塔面板

#### 3.1 登录宝塔面板

1. 浏览器打开面板地址（上面显示的地址）
2. 输入用户名密码登录
3. 首次登录会要求绑定手机号

#### 3.2 安装软件

在宝塔面板的"软件商店"中安装：

| 软件 | 版本 | 说明 |
|------|------|------|
| Nginx | 最新版 | 网页服务器 |
| Node.js 版本管理器 | 最新 | 在"运行环境"分类中 |
| PM2管理器 | 最新 | Node.js进程管理 |

点击"一键安装"，等待安装完成。

#### 3.3 安装 Node.js

1. 点击"Node.js版本管理器" → "设置"
2. 选择 Node.js 20.x 版本
3. 点击"安装"
4. 安装完成后，点击"设置为默认版本"

### 第四步：上传项目文件

#### 4.1 创建网站目录

在宝塔面板：
1. 点击"文件"
2. 进入 `/www/wwwroot`
3. 新建文件夹 `krislift`

#### 4.2 上传项目

**方式1：本地上传**
1. 将整个项目打包成 zip 文件
2. 在宝塔文件管理器中上传
3. 右键解压

**方式2：Git克隆（推荐）**
1. 点击"终端"
2. 执行：
```bash
cd /www/wwwroot
git clone https://您的代码仓库地址 krislift
```

### 第五步：安装依赖和构建

在宝塔终端中执行：

```bash
# 进入项目目录
cd /www/wwwroot/krislift

# 安装 pnpm
npm install -g pnpm

# 安装项目依赖
pnpm install

# 创建环境配置文件
cat > .env.local << 'EOF'
# Supabase 配置（需要您自己申请，见下方说明）
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=您的anon-key
SUPABASE_SERVICE_ROLE_KEY=您的service-role-key

# 网站配置
NEXT_PUBLIC_SITE_URL=https://krislift.com
NEXT_PUBLIC_SITE_NAME=克里斯机械
EOF

# 构建项目
pnpm build
```

### 第六步：使用 PM2 启动

在宝塔面板：
1. 点击"软件商店" → "PM2管理器" → "设置"
2. 点击"添加项目"
3. 填写：
   - 项目名称：krislift
   - 运行目录：/www/wwwroot/krislift
   - 启动文件：选择 `node_modules/next/dist/bin/next`
   - 启动参数：`start`
   - 端口：5000
4. 点击"提交"

或使用终端：
```bash
cd /www/wwwroot/krislift
pm2 start pnpm --name "krislift" -- start
pm2 save
```

### 第七步：配置 Nginx 反向代理

#### 7.1 在宝塔创建网站

1. 点击"网站" → "添加站点"
2. 填写：
   - 域名：krislift.com（或您的域名）
   - PHP版本：纯静态
3. 点击"提交"

#### 7.2 配置反向代理

1. 点击刚创建的网站 → "反向代理" → "添加反向代理"
2. 填写：
   - 代理名称：krislift
   - 目标URL：http://127.0.0.1:5000
   - 发送域名：$host
3. 点击"提交"

#### 7.3 配置 SSL（HTTPS）

1. 点击网站 → "SSL" → "Let's Encrypt"
2. 勾选域名
3. 点击"申请"
4. 申请成功后，开启"强制HTTPS"

### 第八步：域名解析

1. 登录您购买域名的平台（阿里云/腾讯云）
2. 进入"域名管理" → "解析设置"
3. 添加记录：

| 记录类型 | 主机记录 | 记录值 |
|----------|----------|--------|
| A | @ | 服务器IP地址 |
| A | www | 服务器IP地址 |

4. 等待 DNS 生效（通常几分钟到几小时）

### 第九步：完成！

现在访问 `https://krislift.com` 即可看到您的网站！

后台地址：`https://krislift.com/admin/login`
- 用户名：admin
- 密码：admin123

---

## 🔧 方式二：命令行部署（适合有一定基础的用户）

### 一键部署脚本

我已经为您准备了自动部署脚本：

```bash
# 下载并运行部署脚本
curl -fsSL https://您的脚本地址/deploy.sh | bash
```

### 手动部署步骤

```bash
# 1. 更新系统
apt update && apt upgrade -y

# 2. 安装 Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# 3. 安装 pnpm
npm install -g pnpm

# 4. 安装 PM2
npm install -g pm2

# 5. 安装 Nginx
apt install -y nginx

# 6. 克隆项目
cd /var/www
git clone https://您的仓库地址 krislift
cd krislift

# 7. 安装依赖
pnpm install

# 8. 配置环境变量
cp .env.example .env.local
nano .env.local  # 编辑配置

# 9. 构建
pnpm build

# 10. 启动服务
pm2 start pnpm --name "krislift" -- start
pm2 save
pm2 startup

# 11. 配置 Nginx
nano /etc/nginx/sites-available/krislift
# 粘贴 Nginx 配置内容

ln -s /etc/nginx/sites-available/krislift /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx

# 12. 安装 SSL 证书
apt install -y certbot python3-certbot-nginx
certbot --nginx -d krislift.com -d www.krislift.com
```

---

## 📦 Supabase 数据库配置

### 1. 注册 Supabase

1. 访问 https://supabase.com
2. 点击 "Start your project" 注册（可用 GitHub 账号登录）
3. 创建新组织
4. 创建新项目：
   - 名称：krislift
   - 数据库密码：设置一个强密码并保存
   - 区域：选择离中国最近的（如 Singapore）
5. 等待项目创建（约2分钟）

### 2. 获取连接信息

1. 进入项目后，点击左侧 "Project Settings"（齿轮图标）
2. 点击 "API"
3. 记录以下信息：
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - anon public → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - service_role → `SUPABASE_SERVICE_ROLE_KEY`（点击 Reveal 显示）

### 3. 创建数据表

1. 点击左侧 "SQL Editor"
2. 点击 "New query"
3. 复制粘贴建表语句（见下方）
4. 点击 "Run" 执行

```sql
-- 产品表
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT,
    features JSONB,
    images JSONB,
    specifications JSONB,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE
);

-- 新闻表
CREATE TABLE news (
    id SERIAL PRIMARY KEY,
    title VARCHAR(300) NOT NULL,
    content TEXT NOT NULL,
    summary TEXT,
    category VARCHAR(50) NOT NULL,
    cover_image VARCHAR(500),
    source VARCHAR(100),
    source_url VARCHAR(500),
    publish_date TIMESTAMP WITH TIME ZONE,
    is_published BOOLEAN DEFAULT FALSE NOT NULL,
    view_count INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE
);

-- 留言表
CREATE TABLE contact_messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(200),
    phone VARCHAR(50),
    company VARCHAR(200),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 管理员表
CREATE TABLE admin_users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(200) NOT NULL UNIQUE,
    role VARCHAR(20) DEFAULT 'admin' NOT NULL,
    last_login TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE
);

-- 网站设置表
CREATE TABLE site_settings (
    id SERIAL PRIMARY KEY,
    key VARCHAR(100) NOT NULL UNIQUE,
    value JSONB,
    description TEXT,
    updated_at TIMESTAMP WITH TIME ZONE
);

-- 采集关键词表
CREATE TABLE news_keywords (
    id SERIAL PRIMARY KEY,
    keyword VARCHAR(100) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_news_category ON news(category);
CREATE INDEX idx_news_is_published ON news(is_published);
CREATE INDEX idx_contact_messages_is_read ON contact_messages(is_read);
```

---

## ❓ 常见问题

### 1. 访问网站显示 502 Bad Gateway

原因：Node.js 服务没有启动
解决：
```bash
pm2 restart krislift
pm2 logs krislift  # 查看日志
```

### 2. 无法访问后台

原因：可能是端口未开放
解决：
- 阿里云：安全组规则添加 5000 端口
- 腾讯云：防火墙规则添加 5000 端口

### 3. 域名无法访问

原因：DNS 未生效或解析错误
解决：
- 使用 `ping krislift.com` 检查是否解析到服务器IP
- 等待 DNS 生效（最长24小时）

### 4. SSL 证书申请失败

原因：域名未正确解析
解决：
- 确保 A 记录已生效
- 确保 80 端口可访问

### 5. 数据库连接失败

原因：Supabase 配置错误
解决：
- 检查 .env.local 中的配置是否正确
- 检查 Supabase 项目是否正常运行

---

## 📞 获取帮助

如果遇到问题：

1. 查看错误日志：
```bash
pm2 logs krislift
tail -100 /var/log/nginx/error.log
```

2. 检查服务状态：
```bash
pm2 status
systemctl status nginx
```

3. 检查端口占用：
```bash
lsof -i:5000
netstat -tunlp | grep 5000
```

---

## ✅ 部署检查清单

- [ ] 服务器已购买
- [ ] 宝塔面板已安装
- [ ] Node.js 已安装（v20）
- [ ] PM2 已安装
- [ ] 项目文件已上传
- [ ] pnpm install 已执行
- [ ] .env.local 已配置
- [ ] pnpm build 已执行
- [ ] PM2 已启动服务
- [ ] Nginx 反向代理已配置
- [ ] SSL 证书已配置
- [ ] 域名已解析
- [ ] Supabase 数据库已创建
- [ ] 网站可正常访问
- [ ] 后台可正常登录
