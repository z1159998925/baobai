# 💕 浪漫表白动画网站

一个精美的浪漫表白网页项目，融合了手绘心形动画、3D粒子效果、背景音乐和烟花特效，为您的表白时刻增添浪漫色彩。

## ✨ 功能特色

- 🎨 **手绘心形动画** - SVG路径动画绘制爱心，如同亲手绘制
- 🌟 **3D粒子效果** - 使用Three.js创建梦幻的3D粒子聚集和心形动画
- 🎵 **背景音乐播放** - 支持《白月光与朱砂痣》伴奏自动播放
- 🎆 **烟花特效** - 浪漫的烟花动画效果，营造节日氛围
- 📱 **响应式设计** - 完美适配桌面和移动设备
- 🔊 **智能音频** - 符合现代浏览器安全策略的音频播放体验
- 🚀 **一键开始** - 点击"开始体验"按钮即可启动完整动画序列

## 🎬 在线演示

[点击这里查看在线演示](https://your-username.github.io/romantic-confession)

## 🚀 快速开始

### 本地运行

1. **克隆项目**
   ```bash
   git clone https://github.com/your-username/romantic-confession.git
   cd romantic-confession
   ```

2. **启动本地服务器**
   ```bash
   # 使用Python (推荐)
   python3 -m http.server 3002
   
   # 或使用Node.js
   npx serve .
   
   # 或使用PHP
   php -S localhost:3002
   ```

3. **打开浏览器**
   访问 `http://localhost:3002` 即可体验

### 文件结构

```
romantic-confession/
├── index.html          # 主页面文件
├── script.js           # JavaScript逻辑
├── styles.css          # 样式文件
├── background-music.mp3 # 背景音乐文件
├── README.md           # 项目说明
├── package.json        # 项目配置
├── deploy.sh           # 部署脚本
├── netlify.toml        # Netlify配置
├── vercel.json         # Vercel配置
└── manifest.json       # PWA配置
```

## 🛠 技术栈

- **前端框架**: 纯HTML5 + CSS3 + JavaScript (ES6+)
- **3D图形库**: Three.js v0.158.0
- **动画库**: GSAP v3.12.2
- **音频处理**: HTML5 Audio API + Web Audio API
- **样式方案**: 原生CSS3 + Flexbox布局
- **部署平台**: GitHub Pages / Netlify / Vercel

## 📦 部署指南

### GitHub Pages 部署 (推荐)

1. **自动部署**
   ```bash
   # 运行自动部署脚本
   chmod +x deploy.sh
   ./deploy.sh
   ```

2. **手动部署**
   ```bash
   # 初始化Git仓库
   git init
   git add .
   git commit -m "Initial commit: 浪漫表白项目"
   
   # 连接远程仓库
   git remote add origin https://github.com/your-username/romantic-confession.git
   git branch -M main
   git push -u origin main
   ```

3. **启用GitHub Pages**
   - 进入仓库 Settings → Pages
   - 选择 Source: Deploy from a branch
   - 选择 Branch: main / (root)
   - 点击 Save

### Netlify 部署

1. 访问 [netlify.com](https://netlify.com)
2. 点击 "New site from Git"
3. 连接GitHub仓库
4. 部署设置保持默认
5. 点击 "Deploy site"

### Vercel 部署

1. 访问 [vercel.com](https://vercel.com)
2. 使用GitHub账户登录
3. 点击 "New Project"
4. 导入GitHub仓库
5. 点击 "Deploy"

## 🎯 使用说明

1. **打开网站** - 访问部署后的网站链接
2. **等待加载** - 页面会显示加载动画
3. **点击开始** - 点击"开始体验"按钮
4. **享受动画** - 观看完整的浪漫表白动画序列
5. **分享链接** - 将网站链接分享给特别的人

## 🎨 自定义配置

### 更换背景音乐

1. 准备音频文件（推荐MP3格式，128kbps，5MB以内）
2. 将文件命名为 `background-music.mp3`
3. 替换项目根目录中的音频文件

### 修改表白文字

编辑 `script.js` 文件中的文字内容：

```javascript
// 在script.js中找到并修改这些文字
const messages = [
    "你是我心中的白月光",
    "也是我胸口的朱砂痣",
    "愿与你共度每一个浪漫时刻"
];
```

### 调整动画参数

在 `script.js` 中修改动画配置：

```javascript
// 粒子数量（影响性能）
const particleCount = window.innerWidth < 768 ? 800 : 1500;

// 动画持续时间
const animationDuration = 3000;

// 心形大小
const heartSize = 200;
```

## 📱 浏览器兼容性

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ iOS Safari 12+
- ✅ Chrome Mobile 60+

## 🐛 常见问题

### 音频无法播放

**问题**: 背景音乐不播放或报错
**解决方案**:
- 确保音频文件格式正确（MP3推荐）
- 检查文件路径是否正确
- 确认用户已点击"开始体验"按钮
- 查看浏览器控制台错误信息

### 3D动画不显示

**问题**: Three.js动画无法加载
**解决方案**:
- 检查Three.js库是否正确加载
- 确认浏览器支持WebGL
- 查看控制台JavaScript错误

### 移动端显示异常

**问题**: 手机上布局错乱
**解决方案**:
- 检查viewport meta标签
- 测试不同屏幕尺寸
- 确认触摸事件正常工作

## 🔧 开发指南

### 本地开发

```bash
# 启动开发服务器
python3 -m http.server 3002

# 在浏览器中打开
open http://localhost:3002
```

### 代码规范

- 使用ES6+语法
- 保持代码简洁易读
- 添加必要的注释
- 遵循响应式设计原则

### 性能优化

- 根据设备性能调整粒子数量
- 使用requestAnimationFrame优化渲染
- 压缩音频文件大小
- 启用浏览器缓存

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 💖 致谢

- [Three.js](https://threejs.org/) - 3D图形库
- [GSAP](https://greensock.com/gsap/) - 动画库
- 所有为开源社区做出贡献的开发者们

## 📞 联系方式

如果您有任何问题或建议，请通过以下方式联系：

- 📧 Email: your-email@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/your-username/romantic-confession/issues)

---

⭐ 如果这个项目对您有帮助，请给它一个星标！

💕 祝您表白成功！