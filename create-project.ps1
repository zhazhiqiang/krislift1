# 克里斯机械官网 - 一键创建项目文件脚本
# 使用方法：在 PowerShell 中执行此脚本

Write-Host "正在创建项目文件..." -ForegroundColor Green

# 创建目录结构
$dirs = @(
    "src\app\admin\crawler",
    "src\app\admin\login",
    "src\app\admin\messages",
    "src\app\admin\news",
    "src\app\admin\products",
    "src\app\admin\settings",
    "src\app\api\crawler",
    "src\app\contact",
    "src\app\news",
    "src\app\products",
    "src\components\ui",
    "src\hooks",
    "src\lib",
    "src\storage\database\shared",
    "public",
    "deploy",
    "scripts"
)

foreach ($dir in $dirs) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
}

Write-Host "目录结构创建完成" -ForegroundColor Yellow

# 提示用户下载完整源码
Write-Host ""
Write-Host "==============================================" -ForegroundColor Cyan
Write-Host "目录结构已创建！" -ForegroundColor Green
Write-Host ""
Write-Host "由于项目文件较多，建议您：" -ForegroundColor Yellow
Write-Host "1. 访问项目的 GitHub 模板仓库" -ForegroundColor White
Write-Host "2. 或者使用 git pull 获取完整代码" -ForegroundColor White
Write-Host "==============================================" -ForegroundColor Cyan
