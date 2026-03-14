#!/bin/bash

#################################################################
# 克里斯机械官网 - 一键部署脚本
# 适用于：Ubuntu 20.04 / 22.04 / Debian 11+
# 使用方法：bash deploy.sh
#################################################################

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 打印带颜色的信息
info() { echo -e "${BLUE}[INFO]${NC} $1"; }
success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
warn() { echo -e "${YELLOW}[WARN]${NC} $1"; }
error() { echo -e "${RED}[ERROR]${NC} $1"; exit 1; }

# 项目配置
PROJECT_NAME="krislift"
PROJECT_DIR="/var/www/$PROJECT_NAME"
PROJECT_PORT=5000
DOMAIN=""

#################################################################
# 步骤 1：检查系统
#################################################################
check_system() {
    info "检查系统环境..."
    
    if [ ! -f /etc/os-release ]; then
        error "无法识别操作系统，请使用 Ubuntu 或 Debian"
    fi
    
    . /etc/os-release
    
    if [[ "$ID" != "ubuntu" && "$ID" != "debian" ]]; then
        error "此脚本仅支持 Ubuntu 和 Debian 系统"
    fi
    
    success "系统检测通过: $PRETTY_NAME"
}

#################################################################
# 步骤 2：安装依赖
#################################################################
install_dependencies() {
    info "更新系统软件包..."
    apt update -y
    
    info "安装必要工具..."
    apt install -y curl wget git build-essential
    
    success "基础依赖安装完成"
}

#################################################################
# 步骤 3：安装 Node.js
#################################################################
install_nodejs() {
    if command -v node &> /dev/null; then
        NODE_VERSION=$(node -v)
        info "Node.js 已安装: $NODE_VERSION"
        
        if [[ "$NODE_VERSION" < "v18" ]]; then
            warn "Node.js 版本过低，正在升级..."
        else
            return 0
        fi
    fi
    
    info "安装 Node.js 20.x..."
    
    # 使用 NodeSource 仓库
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
    apt install -y nodejs
    
    # 验证安装
    NODE_VERSION=$(node -v)
    NPM_VERSION=$(npm -v)
    
    success "Node.js 安装完成: $NODE_VERSION"
    success "NPM 安装完成: $NPM_VERSION"
}

#################################################################
# 步骤 4：安装 pnpm
#################################################################
install_pnpm() {
    if command -v pnpm &> /dev/null; then
        PNPM_VERSION=$(pnpm -v)
        info "pnpm 已安装: $PNPM_VERSION"
        return 0
    fi
    
    info "安装 pnpm..."
    npm install -g pnpm
    
    PNPM_VERSION=$(pnpm -v)
    success "pnpm 安装完成: $PNPM_VERSION"
}

#################################################################
# 步骤 5：安装 PM2
#################################################################
install_pm2() {
    if command -v pm2 &> /dev/null; then
        PM2_VERSION=$(pm2 -v)
        info "PM2 已安装: $PM2_VERSION"
        return 0
    fi
    
    info "安装 PM2..."
    npm install -g pm2
    
    PM2_VERSION=$(pm2 -v)
    success "PM2 安装完成: $PM2_VERSION"
}

#################################################################
# 步骤 6：安装 Nginx
#################################################################
install_nginx() {
    if command -v nginx &> /dev/null; then
        NGINX_VERSION=$(nginx -v 2>&1 | cut -d/ -f2)
        info "Nginx 已安装: $NGINX_VERSION"
        return 0
    fi
    
    info "安装 Nginx..."
    apt install -y nginx
    
    # 启动 Nginx
    systemctl start nginx
    systemctl enable nginx
    
    success "Nginx 安装完成并已启动"
}

#################################################################
# 步骤 7：创建项目目录
#################################################################
create_project_dir() {
    info "创建项目目录..."
    
    if [ -d "$PROJECT_DIR" ]; then
        warn "项目目录已存在: $PROJECT_DIR"
        read -p "是否删除并重新创建？(y/n): " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            rm -rf "$PROJECT_DIR"
        else
            error "部署已取消"
        fi
    fi
    
    mkdir -p "$PROJECT_DIR"
    success "项目目录创建完成: $PROJECT_DIR"
}

#################################################################
# 步骤 8：克隆项目（或提示上传）
#################################################################
setup_project() {
    info "设置项目文件..."
    
    # 检查当前目录是否是项目目录
    if [ -f "package.json" ] && [ -f "next.config.ts" ]; then
        info "检测到项目文件在当前目录，复制到 $PROJECT_DIR"
        cp -r . "$PROJECT_DIR/"
    else
        warn "未检测到项目文件"
        echo ""
        echo "请选择项目文件来源："
        echo "  1) 从 Git 仓库克隆"
        echo "  2) 手动上传（稍后操作）"
        read -p "请选择 (1/2): " -n 1 -r
        echo
        
        if [[ $REPLY == "1" ]]; then
            read -p "请输入 Git 仓库地址: " GIT_REPO
            if [ -n "$GIT_REPO" ]; then
                git clone "$GIT_REPO" "$PROJECT_DIR"
                success "项目克隆完成"
            else
                error "Git 仓库地址不能为空"
            fi
        else
            warn "请手动将项目文件上传到 $PROJECT_DIR"
            read -p "上传完成后按回车继续..."
            
            if [ ! -f "$PROJECT_DIR/package.json" ]; then
                error "未找到项目文件，请检查上传是否完成"
            fi
        fi
    fi
    
    cd "$PROJECT_DIR"
    success "项目设置完成"
}

#################################################################
# 步骤 9：安装项目依赖
#################################################################
install_project_dependencies() {
    info "安装项目依赖..."
    cd "$PROJECT_DIR"
    
    pnpm install
    
    success "项目依赖安装完成"
}

#################################################################
# 步骤 10：配置环境变量
#################################################################
configure_env() {
    info "配置环境变量..."
    cd "$PROJECT_DIR"
    
    if [ -f ".env.local" ]; then
        warn ".env.local 已存在"
        read -p "是否重新配置？(y/n): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            return 0
        fi
    fi
    
    echo ""
    echo "=============================================="
    echo "请输入 Supabase 配置信息"
    echo "（如果还没有 Supabase 账号，请访问 https://supabase.com 注册）"
    echo "=============================================="
    echo ""
    
    read -p "Supabase Project URL (例如: https://xxxxx.supabase.co): " SUPABASE_URL
    read -p "Supabase Anon Key: " SUPABASE_ANON_KEY
    read -p "Supabase Service Role Key: " SUPABASE_SERVICE_KEY
    
    # 获取域名
    read -p "网站域名 (例如: krislift.com): " DOMAIN
    
    # 创建环境文件
    cat > .env.local << EOF
# Supabase 数据库配置
NEXT_PUBLIC_SUPABASE_URL=${SUPABASE_URL}
NEXT_PUBLIC_SUPABASE_ANON_KEY=${SUPABASE_ANON_KEY}
SUPABASE_SERVICE_ROLE_KEY=${SUPABASE_SERVICE_KEY}

# 网站配置
NEXT_PUBLIC_SITE_URL=https://${DOMAIN}
NEXT_PUBLIC_SITE_NAME=克里斯机械
EOF
    
    success "环境变量配置完成"
}

#################################################################
# 步骤 11：构建项目
#################################################################
build_project() {
    info "构建项目..."
    cd "$PROJECT_DIR"
    
    pnpm build
    
    success "项目构建完成"
}

#################################################################
# 步骤 12：启动服务
#################################################################
start_service() {
    info "启动服务..."
    cd "$PROJECT_DIR"
    
    # 停止旧服务（如果存在）
    pm2 delete "$PROJECT_NAME" 2>/dev/null || true
    
    # 启动新服务
    pm2 start pnpm --name "$PROJECT_NAME" -- start
    
    # 保存 PM2 配置
    pm2 save
    
    # 设置开机自启
    pm2 startup | tail -n 1 | bash || true
    
    success "服务启动完成"
    
    echo ""
    pm2 list
}

#################################################################
# 步骤 13：配置 Nginx
#################################################################
configure_nginx() {
    info "配置 Nginx..."
    
    if [ -z "$DOMAIN" ]; then
        read -p "请输入网站域名 (例如: krislift.com): " DOMAIN
    fi
    
    # 创建 Nginx 配置
    cat > /etc/nginx/sites-available/$PROJECT_NAME << EOF
server {
    listen 80;
    server_name ${DOMAIN} www.${DOMAIN};

    location / {
        proxy_pass http://127.0.0.1:${PROJECT_PORT};
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
        proxy_read_timeout 300s;
        proxy_connect_timeout 75s;
    }

    # 静态资源缓存
    location /_next/static/ {
        proxy_pass http://127.0.0.1:${PROJECT_PORT};
        proxy_cache_valid 200 30d;
        add_header Cache-Control "public, max-age=2592000, immutable";
    }

    # Gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
EOF
    
    # 启用站点配置
    ln -sf /etc/nginx/sites-available/$PROJECT_NAME /etc/nginx/sites-enabled/
    
    # 删除默认站点
    rm -f /etc/nginx/sites-enabled/default
    
    # 测试配置
    nginx -t
    
    # 重载 Nginx
    systemctl reload nginx
    
    success "Nginx 配置完成"
}

#################################################################
# 步骤 14：配置 SSL
#################################################################
configure_ssl() {
    info "配置 SSL 证书..."
    
    # 检查是否安装 certbot
    if ! command -v certbot &> /dev/null; then
        info "安装 Certbot..."
        apt install -y certbot python3-certbot-nginx
    fi
    
    echo ""
    echo "是否配置免费 SSL 证书？(Let's Encrypt)"
    echo "注意：域名必须已经正确解析到此服务器"
    read -p "配置 SSL？(y/n): " -n 1 -r
    echo
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        certbot --nginx -d "$DOMAIN" -d "www.$DOMAIN" --non-interactive --agree-tos --register-unsafely-without-email || \
        certbot --nginx -d "$DOMAIN" --non-interactive --agree-tos --register-unsafely-without-email || \
        warn "SSL 证书配置失败，请检查域名解析后手动执行: certbot --nginx"
        
        success "SSL 配置完成"
    else
        warn "跳过 SSL 配置，您可以稍后手动运行: certbot --nginx"
    fi
}

#################################################################
# 步骤 15：显示完成信息
#################################################################
show_completion() {
    SERVER_IP=$(curl -s ifconfig.me 2>/dev/null || echo "您的服务器IP")
    
    echo ""
    echo "============================================================"
    echo -e "${GREEN}部署完成！${NC}"
    echo "============================================================"
    echo ""
    echo "网站访问地址："
    echo "  HTTP:  http://${DOMAIN}"
    echo "  HTTPS: https://${DOMAIN} (如果配置了SSL)"
    echo ""
    echo "后台管理地址："
    echo "  https://${DOMAIN}/admin/login"
    echo ""
    echo "后台登录账号："
    echo "  用户名: admin"
    echo "  密码: admin123"
    echo ""
    echo "常用命令："
    echo "  查看服务状态: pm2 status"
    echo "  查看服务日志: pm2 logs $PROJECT_NAME"
    echo "  重启服务:     pm2 restart $PROJECT_NAME"
    echo "  停止服务:     pm2 stop $PROJECT_NAME"
    echo ""
    echo "项目目录: $PROJECT_DIR"
    echo ""
    echo "============================================================"
    echo "感谢使用！如有问题，请查看日志或联系技术支持"
    echo "============================================================"
}

#################################################################
# 主函数
#################################################################
main() {
    clear
    echo ""
    echo "============================================================"
    echo "      克里斯机械官网 - 一键部署脚本"
    echo "============================================================"
    echo ""
    
    # 检查是否为 root 用户
    if [ "$EUID" -ne 0 ]; then
        error "请使用 root 用户运行此脚本: sudo bash deploy.sh"
    fi
    
    # 执行部署步骤
    check_system
    install_dependencies
    install_nodejs
    install_pnpm
    install_pm2
    install_nginx
    create_project_dir
    setup_project
    install_project_dependencies
    configure_env
    build_project
    start_service
    configure_nginx
    configure_ssl
    show_completion
}

# 运行主函数
main
