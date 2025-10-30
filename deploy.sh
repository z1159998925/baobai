#!/bin/bash

# 浪漫表白项目自动部署脚本
# 支持 GitHub Pages 一键部署

set -e  # 遇到错误立即退出

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 打印带颜色的消息
print_message() {
    echo -e "${GREEN}[部署] $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}[警告] $1${NC}"
}

print_error() {
    echo -e "${RED}[错误] $1${NC}"
}

print_info() {
    echo -e "${BLUE}[信息] $1${NC}"
}

# 检查必要的命令
check_requirements() {
    print_message "检查部署环境..."
    
    if ! command -v git &> /dev/null; then
        print_error "Git 未安装，请先安装 Git"
        exit 1
    fi
    
    print_info "✓ Git 已安装"
}

# 检查必要文件
check_files() {
    print_message "检查项目文件..."
    
    required_files=("index.html" "script.js" "styles.css" "background-music.mp3")
    
    for file in "${required_files[@]}"; do
        if [[ ! -f "$file" ]]; then
            print_error "缺少必要文件: $file"
            exit 1
        fi
        print_info "✓ $file 存在"
    done
}

# 获取用户输入
get_user_input() {
    print_message "配置部署信息..."
    
    # 获取 GitHub 用户名
    if [[ -z "$GITHUB_USERNAME" ]]; then
        read -p "请输入您的 GitHub 用户名: " GITHUB_USERNAME
        if [[ -z "$GITHUB_USERNAME" ]]; then
            print_error "GitHub 用户名不能为空"
            exit 1
        fi
    fi
    
    # 获取仓库名
    if [[ -z "$REPO_NAME" ]]; then
        read -p "请输入仓库名 (默认: romantic-confession): " REPO_NAME
        REPO_NAME=${REPO_NAME:-romantic-confession}
    fi
    
    # 获取提交信息
    if [[ -z "$COMMIT_MESSAGE" ]]; then
        read -p "请输入提交信息 (默认: Deploy romantic confession project): " COMMIT_MESSAGE
        COMMIT_MESSAGE=${COMMIT_MESSAGE:-"Deploy romantic confession project"}
    fi
    
    print_info "GitHub 用户名: $GITHUB_USERNAME"
    print_info "仓库名: $REPO_NAME"
    print_info "提交信息: $COMMIT_MESSAGE"
}

# 初始化 Git 仓库
init_git() {
    print_message "初始化 Git 仓库..."
    
    if [[ ! -d ".git" ]]; then
        git init
        print_info "✓ Git 仓库已初始化"
    else
        print_info "✓ Git 仓库已存在"
    fi
    
    # 设置默认分支为 main
    git branch -M main 2>/dev/null || true
}

# 添加远程仓库
add_remote() {
    print_message "配置远程仓库..."
    
    REMOTE_URL="https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"
    
    # 检查是否已有 origin 远程仓库
    if git remote get-url origin &> /dev/null; then
        print_warning "远程仓库 origin 已存在，将更新 URL"
        git remote set-url origin "$REMOTE_URL"
    else
        git remote add origin "$REMOTE_URL"
    fi
    
    print_info "✓ 远程仓库已配置: $REMOTE_URL"
}

# 提交代码
commit_code() {
    print_message "提交代码..."
    
    # 添加所有文件
    git add .
    
    # 检查是否有变更
    if git diff --staged --quiet; then
        print_warning "没有检测到文件变更"
        return
    fi
    
    # 提交代码
    git commit -m "$COMMIT_MESSAGE"
    print_info "✓ 代码已提交"
}

# 推送到 GitHub
push_to_github() {
    print_message "推送到 GitHub..."
    
    # 推送到 main 分支
    if git push -u origin main; then
        print_info "✓ 代码已推送到 GitHub"
    else
        print_error "推送失败，请检查："
        print_error "1. GitHub 仓库是否存在"
        print_error "2. 是否有推送权限"
        print_error "3. 网络连接是否正常"
        exit 1
    fi
}

# 显示部署结果
show_result() {
    print_message "部署完成！"
    
    echo ""
    print_info "🎉 恭喜！您的浪漫表白网站已成功部署"
    echo ""
    print_info "📋 接下来的步骤："
    print_info "1. 访问 GitHub 仓库: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    print_info "2. 进入 Settings → Pages"
    print_info "3. 在 Source 下选择 'Deploy from a branch'"
    print_info "4. 选择 'main' 分支和 '/ (root)' 文件夹"
    print_info "5. 点击 'Save'"
    echo ""
    print_info "🌐 网站将在以下地址可用:"
    print_info "   https://$GITHUB_USERNAME.github.io/$REPO_NAME"
    echo ""
    print_info "⏰ 通常需要等待 5-10 分钟生效"
    echo ""
    print_info "💡 提示："
    print_info "   - 如需更新网站，只需再次运行此脚本"
    print_info "   - 可以在 GitHub 仓库设置中配置自定义域名"
    print_info "   - 建议启用 'Enforce HTTPS' 选项"
    echo ""
    print_message "祝您表白成功！💕"
}

# 主函数
main() {
    echo ""
    print_message "🚀 浪漫表白项目自动部署脚本"
    print_message "================================"
    echo ""
    
    check_requirements
    check_files
    get_user_input
    
    echo ""
    read -p "确认开始部署？(y/N): " confirm
    if [[ ! "$confirm" =~ ^[Yy]$ ]]; then
        print_info "部署已取消"
        exit 0
    fi
    
    echo ""
    init_git
    add_remote
    commit_code
    push_to_github
    
    echo ""
    show_result
}

# 处理中断信号
trap 'print_error "部署被中断"; exit 1' INT TERM

# 运行主函数
main "$@"