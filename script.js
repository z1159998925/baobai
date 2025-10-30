// 全局变量
let scene, camera, renderer, particles, heartGeometry;
let animationPhase = 'loading';
let isAnimationPlaying = true;
let isMusicPlaying = false;
let starField = [];
let fireworks = [];
let audioContext;
let backgroundMusicNodes = [];
let mouseTrail = [];
let particleSystem;
let hasUserInteracted = false;
let autoplayAttempted = false;

// 动画时间控制
const ANIMATION_DURATIONS = {
    loading: 3000,
    handDrawing: 4500,        // 增加手绘时间，让爱心绘制更优雅
    particleTransition: 4000, // 增加粒子聚集时间，让过渡更自然
    '3dHeart': 8000,
    fireworks: 5000
};

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    console.log('🚀 初始化应用程序...');
    
    showLoadingScreen();
    generatePerfectHeartPath(); // 生成完美的爱心路径
    
    setTimeout(function() {
        console.log('⏰ 加载完成，开始自动播放检测');
        hideLoadingScreen();
        
        // 尝试自动播放检测
        try {
            attemptAutoplay();
        } catch (error) {
            console.error('❌ 自动播放检测失败:', error);
            console.log('🔄 使用备用启动方式');
            showStartExperienceButton();
        }
        
        // 备用机制：如果5秒后还没有启动，强制显示按钮
        setTimeout(() => {
            if (animationPhase === 'loading') {
                console.log('⚠️ 检测到可能的启动问题，强制显示开始按钮');
                showStartExperienceButton();
            }
        }, 5000);
        
    }, ANIMATION_DURATIONS.loading);
    
    initializeEventListeners();
    initializeStarField();
    initializeFireworks();
    initializeEnhancements();
}

function showLoadingScreen() {
    const loading = document.getElementById('loading');
    loading.style.display = 'flex';
}

function hideLoadingScreen() {
    const loading = document.getElementById('loading');
    const mainContainer = document.getElementById('main-container');
    
    loading.style.opacity = '0';
    setTimeout(function() {
        loading.style.display = 'none';
        mainContainer.classList.remove('hidden');
    }, 1000);
}

// 尝试自动播放检测
function attemptAutoplay() {
    console.log('开始自动播放检测...');
    autoplayAttempted = true;
    
    const backgroundMusic = document.getElementById('background-music');
    
    // 预加载音频
    if (backgroundMusic) {
        backgroundMusic.load();
        
        // 尝试静音播放来检测自动播放策略
        const testAudio = backgroundMusic.cloneNode();
        testAudio.muted = true;
        testAudio.volume = 0;
        
        const playPromise = testAudio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                console.log('自动播放检测：浏览器允许自动播放');
                testAudio.pause();
                // 直接开始体验，不显示开始按钮
                startExperience();
            }).catch((error) => {
                console.log('自动播放检测：浏览器阻止自动播放，显示开始按钮');
                console.log('错误详情:', error.name, error.message);
                showStartExperienceButton();
            });
        } else {
            console.log('自动播放检测：浏览器不支持Promise，显示开始按钮');
            showStartExperienceButton();
        }
    } else {
        console.log('自动播放检测：未找到音频元素，显示开始按钮');
        showStartExperienceButton();
    }
}

// 显示开始体验按钮
function showStartExperienceButton() {
    console.log('showStartExperienceButton 被调用');
    const startOverlay = document.getElementById('start-experience');
    const startBtn = document.getElementById('start-btn');
    
    console.log('startOverlay 元素:', startOverlay);
    console.log('startBtn 元素:', startBtn);
    
    if (startOverlay && startBtn) {
        console.log('显示开始体验按钮');
        startOverlay.style.display = 'flex';
        startOverlay.style.visibility = 'visible';
        startOverlay.style.opacity = '1';
        startOverlay.classList.remove('hidden');
        
        // 移除可能存在的旧事件监听器
        const newStartBtn = startBtn.cloneNode(true);
        startBtn.parentNode.replaceChild(newStartBtn, startBtn);
        
        // 添加点击事件
        newStartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('🎯 开始体验按钮被点击！');
            hasUserInteracted = true;
            
            try {
                hideStartExperienceButton();
                startExperience();
            } catch (error) {
                console.error('启动体验时出错:', error);
                // 备用启动方式
                console.log('使用备用启动方式');
                startMainAnimation();
            }
        });
        
        // 添加触摸事件支持
        newStartBtn.addEventListener('touchstart', function(e) {
            console.log('触摸开始');
            this.style.transform = 'scale(0.95)';
        }, { passive: true });
        
        newStartBtn.addEventListener('touchend', function(e) {
            console.log('触摸结束');
            this.style.transform = 'scale(1)';
        }, { passive: true });
        
        console.log('✅ 事件监听器已绑定');
    } else {
        console.error('❌ 未找到必要的DOM元素');
        console.log('startOverlay:', startOverlay);
        console.log('startBtn:', startBtn);
        
        // 备用方案：直接启动
        console.log('使用备用方案直接启动');
        setTimeout(() => {
            startExperience();
        }, 1000);
    }
}

// 隐藏开始体验按钮
function hideStartExperienceButton() {
    const startOverlay = document.getElementById('start-experience');
    if (startOverlay) {
        startOverlay.classList.add('hidden');
        setTimeout(() => {
            startOverlay.style.display = 'none';
        }, 800);
    }
}

// 开始完整体验（动画+音乐）
function startExperience() {
    console.log('🚀 开始完整体验...');
    console.log('hasUserInteracted:', hasUserInteracted);
    console.log('autoplayAttempted:', autoplayAttempted);
    
    try {
        // 如果用户已经交互过，尝试播放音乐
        if (hasUserInteracted || !autoplayAttempted) {
            console.log('🎵 尝试播放背景音乐');
            playBackgroundMusic();
        }
        
        // 开始主动画
        console.log('🎬 启动主动画');
        startMainAnimation();
        
        console.log('✅ 体验启动成功');
    } catch (error) {
        console.error('❌ 启动体验时出错:', error);
        
        // 确保至少动画能启动
        try {
            startMainAnimation();
        } catch (animError) {
            console.error('❌ 启动动画也失败:', animError);
        }
    }
}

// 移动端触摸优化
function addMobileOptimizations() {
    // 防止移动端双击缩放
    document.addEventListener('touchstart', function(e) {
        if (e.touches.length > 1) {
            e.preventDefault();
        }
    }, { passive: false });
    
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(e) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // 添加触摸反馈
    const startButton = document.querySelector('.start-button');
    if (startButton) {
        startButton.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        }, { passive: true });
        
        startButton.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        }, { passive: true });
    }
    
    // 检测设备方向变化
    window.addEventListener('orientationchange', function() {
        setTimeout(function() {
            // 重新调整画布大小
            if (typeof resizeCanvas === 'function') {
                resizeCanvas();
            }
        }, 100);
    });
    
    // 移动端性能优化
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        console.log('检测到移动设备，启用性能优化');
        
        // 降低粒子数量
        if (typeof particleCount !== 'undefined') {
            particleCount = Math.min(particleCount, 300);
        }
        
        // 优化动画帧率
        document.body.classList.add('mobile-device');
    }
}

// 生成完美的爱心路径
function generatePerfectHeartPath() {
    const heartPath = document.getElementById('heart-path');
    if (!heartPath) return;
    
    // 使用精确的爱心数学公式: x = 16sin³(t), y = 13cos(t) - 5cos(2t) - 2cos(3t) - cos(4t)
    const points = [];
    const steps = 200; // 增加点数以获得更平滑的曲线
    
    for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * 2 * Math.PI;
        
        // 爱心参数方程
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        
        // 调整坐标系，使爱心居中并适合SVG视图框
        const centerX = 200;
        const centerY = 200;
        const scale = 6; // 调整大小
        
        const svgX = centerX + x * scale;
        const svgY = centerY - y * scale; // 翻转Y轴
        
        points.push([svgX, svgY]);
    }
    
    // 生成SVG路径字符串
    let pathData = `M ${points[0][0]},${points[0][1]}`;
    
    // 使用贝塞尔曲线创建平滑路径
    for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const next = points[i + 1] || points[0]; // 闭合路径
        
        // 计算控制点
        const cp1x = prev[0] + (curr[0] - prev[0]) * 0.3;
        const cp1y = prev[1] + (curr[1] - prev[1]) * 0.3;
        const cp2x = curr[0] - (next[0] - curr[0]) * 0.3;
        const cp2y = curr[1] - (next[1] - curr[1]) * 0.3;
        
        if (i === 1) {
            pathData += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${curr[0]},${curr[1]}`;
        } else {
            pathData += ` S ${cp2x},${cp2y} ${curr[0]},${curr[1]}`;
        }
    }
    
    pathData += ' Z'; // 闭合路径
    
    // 设置路径
    heartPath.setAttribute('d', pathData);
    
    // 计算路径长度并设置动画属性
    const pathLength = heartPath.getTotalLength();
    heartPath.style.strokeDasharray = pathLength;
    heartPath.style.strokeDashoffset = pathLength;
}

function startMainAnimation() {
    animationPhase = 'handDrawing';
    
    // 如果还没有用户交互，显示音乐提示
    if (!hasUserInteracted && !isMusicPlaying) {
        showMusicPrompt();
    }
    
    startHandDrawingAnimation();
}

// 手绘爱心动画
function startHandDrawingAnimation() {
    console.log('startHandDrawingAnimation 被调用');
    const heartPath = document.getElementById('heart-path');
    
    // 开始绘制动画
    heartPath.style.transition = 'stroke-dashoffset ' + ANIMATION_DURATIONS.handDrawing + 'ms ease-in-out';
    heartPath.style.strokeDashoffset = '0';
    console.log('手绘动画已开始，持续时间:', ANIMATION_DURATIONS.handDrawing, 'ms');
    
    if (isMusicPlaying) {
        playDrawingSound();
    }
    
    setTimeout(function() {
        console.log('手绘动画完成，切换到粒子转换阶段');
        animationPhase = 'particleTransition';
        startParticleTransition();
    }, ANIMATION_DURATIONS.handDrawing);
}

function playDrawingSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.5);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        console.log('音频播放失败:', e);
    }
}

// 粒子转换动画
function startParticleTransition() {
    console.log('startParticleTransition 被调用');
    const svgContainer = document.getElementById('svg-container');
    const threejsContainer = document.getElementById('threejs-container');
    
    // 短暂停顿后开始粒子聚集动画
    setTimeout(function() {
        console.log('开始粒子转换：隐藏SVG，初始化Three.js');
        svgContainer.classList.add('fade-out');
        initializeThreeJS();
        startParticleGatheringAnimation();
    }, 500);
    
    // 显示3D容器，但不立即调用start3DHeartAnimation
    // 因为粒子聚集完成后会自动切换到3D粒子系统
    setTimeout(function() {
        threejsContainer.classList.add('show');
    }, 1000);
    
    // 注释掉重复的start3DHeartAnimation调用，因为现在在粒子聚集完成后立即调用
    // setTimeout(function() {
    //     if (animationPhase === '3dHeart') {
    //         start3DHeartAnimation();
    //     }
    // }, ANIMATION_DURATIONS.particleTransition + 500);
}

// 粒子聚集动画
function startParticleGatheringAnimation() {
    console.log('startParticleGatheringAnimation 被调用');
    if (!scene) {
        console.log('错误：scene 不存在');
        return;
    }
    
    // 性能优化：检测设备性能
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isLowPerformance = isMobile || window.innerWidth < 768;
    
    // 首先创建临时的3D粒子爱心来获取目标位置
    const tempParticles = createEnhanced3DParticles();
    const finalPositions = tempParticles.geometry.attributes.position.array.slice();
    const particleCount = finalPositions.length / 3;
    
    // 移除临时粒子，我们将创建聚集动画的粒子
    scene.remove(tempParticles);
    
    // 创建初始随机位置（从屏幕四面八方）
    const initialPositions = new Float32Array(finalPositions.length);
    const currentPositions = new Float32Array(finalPositions.length);
    
    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        
        // 从屏幕边缘随机生成初始位置
        const edge = Math.floor(Math.random() * 4); // 0:上, 1:右, 2:下, 3:左
        let startX, startY, startZ;
        
        switch (edge) {
            case 0: // 从上方飞入
                startX = (Math.random() - 0.5) * 15;
                startY = 12 + Math.random() * 8;  // 从更远的地方开始
                startZ = (Math.random() - 0.5) * 3;
                break;
            case 1: // 从右方飞入
                startX = 12 + Math.random() * 8;  // 从更远的地方开始
                startY = (Math.random() - 0.5) * 15;
                startZ = (Math.random() - 0.5) * 3;
                break;
            case 2: // 从下方飞入
                startX = (Math.random() - 0.5) * 15;
                startY = -12 - Math.random() * 8;  // 从更远的地方开始
                startZ = (Math.random() - 0.5) * 3;
                break;
            case 3: // 从左方飞入
                startX = -12 - Math.random() * 8;  // 从更远的地方开始
                startY = (Math.random() - 0.5) * 15;
                startZ = (Math.random() - 0.5) * 3;
                break;
        }
        
        initialPositions[i3] = startX;
        initialPositions[i3 + 1] = startY;
        initialPositions[i3 + 2] = startZ;
        
        currentPositions[i3] = startX;
        currentPositions[i3 + 1] = startY;
        currentPositions[i3 + 2] = startZ;
    }
    
    // 创建用于聚集动画的粒子系统
    const gatheringGeometry = new THREE.BufferGeometry();
    gatheringGeometry.setAttribute('position', new THREE.BufferAttribute(currentPositions, 3));
    
    // 创建更明显的粒子材质用于聚集动画
    const gatheringMaterial = new THREE.PointsMaterial({
        color: 0xff1493,  // 更鲜艳的深粉色
        size: 1.0,        // 进一步增加粒子大小，确保可见
        transparent: true,
        opacity: 1.0,     // 完全不透明
        sizeAttenuation: false  // 禁用距离衰减，保持粒子大小一致
    });
    
    // 移除之前的粒子（如果存在）
    if (particles) {
        scene.remove(particles);
    }
    
    // 创建聚集动画的粒子对象
    particles = new THREE.Points(gatheringGeometry, gatheringMaterial);
    scene.add(particles);
    console.log('粒子聚集系统已创建，粒子数量:', particleCount);
    console.log('粒子材质设置 - 颜色:', gatheringMaterial.color.getHexString(), '大小:', gatheringMaterial.size, '透明度:', gatheringMaterial.opacity);
    
    // 动画参数 - 增加持续时间让聚集效果更明显
    const animationDuration = ANIMATION_DURATIONS.particleTransition + 1000; // 增加1秒让聚集更明显
    let startTime = null;
    console.log('开始粒子聚集动画，持续时间:', animationDuration, 'ms');
    
    function animateGathering(currentTime) {
        if (!startTime) {
            startTime = currentTime;
            console.log('粒子聚集动画开始，startTime:', startTime);
        }
        
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / animationDuration, 1);
        
        // 显示进度（用于调试）- 每5%显示一次
        const progressPercent = Math.round(progress * 100);
        if (progressPercent % 5 === 0 && progressPercent > 0) {
            console.log('粒子聚集进度:', progressPercent + '%', '经过时间:', elapsed, 'ms', '动画总时长:', animationDuration, 'ms');
        }
        
        // 使用缓动函数（easeOutCubic）
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        
        // 更新所有粒子位置（简化逻辑，移除批量更新）
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            
            // 线性插值从初始位置到最终位置
            currentPositions[i3] = initialPositions[i3] + (finalPositions[i3] - initialPositions[i3]) * easeProgress;
            currentPositions[i3 + 1] = initialPositions[i3 + 1] + (finalPositions[i3 + 1] - initialPositions[i3 + 1]) * easeProgress;
            currentPositions[i3 + 2] = initialPositions[i3 + 2] + (finalPositions[i3 + 2] - initialPositions[i3 + 2]) * easeProgress;
        }
        
        // 更新粒子位置
        try {
            particles.geometry.attributes.position.array = currentPositions;
            particles.geometry.attributes.position.needsUpdate = true;
        } catch (error) {
            console.error('更新粒子位置时出错:', error);
            return;
        }
        
        if (progress < 1) {
            requestAnimationFrame((time) => animateGathering(time));
        } else {
            // 动画完成，设置最终位置
            particles.geometry.attributes.position.array = finalPositions;
            particles.geometry.attributes.position.needsUpdate = true;
            
            // 粒子聚集完成后，立即转换为3D粒子爱心系统
            setTimeout(() => {
                console.log('粒子聚集完成，开始转换为3D粒子爱心');
                
                // 移除聚集动画的粒子系统
                if (particles) {
                    scene.remove(particles);
                    particles = null;
                }
                
                // 创建新的3D粒子爱心系统
                createEnhanced3DParticles();
                
                // 更新动画状态
                animationPhase = '3dHeart';
                console.log('动画状态已切换到:', animationPhase);
                
                // 立即启动3D心形动画的其他功能（文字显示等）
                start3DHeartAnimation();
            }, 200); // 短暂延迟确保视觉连续性
        }
    }
    
    // 开始聚集动画
    requestAnimationFrame(animateGathering);
}

// 初始化Three.js场景
function initializeThreeJS() {
    const container = document.getElementById('threejs-canvas');
    
    scene = new THREE.Scene();
    
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 3.5; // 减小相机距离让爱心显示更大
    camera.position.y = 0; // 居中显示爱心
    
    renderer = new THREE.WebGLRenderer({ 
        canvas: container, 
        alpha: true,
        antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    
    // 不立即创建粒子爱心，等待聚集动画完成后再创建
    // createHeartParticles();
    animate3D();
}

function createHeartParticles() {
    // 使用增强版本的3D粒子系统
    return createEnhanced3DParticles();
}

// 3D爱心动画
function start3DHeartAnimation() {
    console.log('start3DHeartAnimation 被调用');
    
    setTimeout(function() {
        console.log('准备显示消息');
        showMessage();
    }, 2000);
    
    setTimeout(function() {
        console.log('准备启动烟花动画');
        animationPhase = 'fireworks';
        startFireworksAnimation();
    }, ANIMATION_DURATIONS['3dHeart']);
}

function showMessage() {
    console.log('showMessage 函数被调用');
    const messageContainer = document.getElementById('message-container');
    messageContainer.classList.add('show');
    console.log('消息容器显示状态已设置');
    
    const mainMessage = document.getElementById('main-message');
    const subMessage = document.getElementById('sub-message');
    
    typeWriter(mainMessage, '我爱你', 200);
    setTimeout(function() {
        typeWriter(subMessage, '愿与你共度每一个美好时光', 100);
    }, 1000);
}

function typeWriter(element, text, speed) {
    element.textContent = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 3D渲染循环
function animate3D() {
    if (!isAnimationPlaying) return;
    
    requestAnimationFrame(animate3D);
    
    // 在3D心形阶段和烟花阶段都旋转粒子，避免与聚集动画冲突
    if (particles && (animationPhase === '3dHeart' || animationPhase === 'fireworks')) {
        particles.rotation.y += 0.005;
        particles.rotation.x = Math.sin(Date.now() * 0.001) * 0.1;
        
        // 更新着色器时间uniform
        if (particles.material && particles.material.uniforms) {
            particles.material.uniforms.time.value = Date.now() * 0.001;
        }
        

    }
    
    renderer.render(scene, camera);
}

// 星空背景
function initializeStarField() {
    const canvas = document.getElementById('starfield');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    for (let i = 0; i < 200; i++) {
        starField.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speed: Math.random() * 0.5 + 0.1,
            opacity: Math.random()
        });
    }
    
    animateStarField();
}

function animateStarField() {
    const canvas = document.getElementById('starfield');
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    starField.forEach(function(star) {
        star.y += star.speed;
        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
        
        star.opacity += (Math.random() - 0.5) * 0.02;
        star.opacity = Math.max(0.1, Math.min(1, star.opacity));
        
        ctx.save();
        ctx.globalAlpha = star.opacity;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    });
    
    if (Math.random() < 0.001) {
        createMeteor();
    }
    
    requestAnimationFrame(animateStarField);
}

function createMeteor() {
    const canvas = document.getElementById('starfield');
    const ctx = canvas.getContext('2d');
    
    const meteor = {
        x: Math.random() * canvas.width,
        y: 0,
        length: Math.random() * 80 + 20,
        speed: Math.random() * 10 + 5,
        opacity: 1
    };
    
    function animateMeteor() {
        meteor.y += meteor.speed;
        meteor.x += meteor.speed * 0.5;
        meteor.opacity -= 0.02;
        
        if (meteor.opacity > 0 && meteor.y < canvas.height) {
            ctx.save();
            ctx.globalAlpha = meteor.opacity;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(meteor.x, meteor.y);
            ctx.lineTo(meteor.x - meteor.length, meteor.y - meteor.length);
            ctx.stroke();
            ctx.restore();
            
            requestAnimationFrame(animateMeteor);
        }
    }
    
    animateMeteor();
}

// 烟花效果
function initializeFireworks() {
    const canvas = document.getElementById('fireworks');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function startFireworksAnimation() {
    console.log('startFireworksAnimation 被调用');
    setInterval(function() {
        if (animationPhase === 'fireworks') {
            createFirework();
        }
    }, 800);
    
    animateFireworks();
}

function createFirework() {
    // 使用增强版本的烟花
    const firework = createEnhancedFirework();
    fireworks.push(firework);
}

function animateFireworks() {
    const canvas = document.getElementById('fireworks');
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = fireworks.length - 1; i >= 0; i--) {
        const firework = fireworks[i];
        
        if (!firework.exploded) {
            firework.y -= firework.speed;
            
            ctx.save();
            ctx.fillStyle = firework.color;
            ctx.beginPath();
            ctx.arc(firework.x, firework.y, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            
            if (firework.y <= firework.targetY) {
                explodeFirework(firework);
            }
        } else {
            let allParticlesDead = true;
            
            firework.particles.forEach(function(particle) {
                if (particle.life > 0) {
                    allParticlesDead = false;
                    
                    particle.x += particle.vx;
                    particle.y += particle.vy;
                    particle.vy += 0.1;
                    particle.life -= 0.02;
                    
                    ctx.save();
                    ctx.globalAlpha = particle.life;
                    ctx.fillStyle = particle.color;
                    ctx.beginPath();
                    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }
            });
            
            if (allParticlesDead) {
                fireworks.splice(i, 1);
            }
        }
    }
    
    requestAnimationFrame(animateFireworks);
}

function explodeFirework(firework) {
    firework.exploded = true;
    
    for (let i = 0; i < 30; i++) {
        const angle = (Math.PI * 2 * i) / 30;
        const speed = Math.random() * 5 + 2;
        
        firework.particles.push({
            x: firework.x,
            y: firework.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            color: 'hsl(' + Math.random() * 360 + ', 100%, 60%)',
            size: Math.random() * 3 + 1
        });
    }
}

// 事件监听器
function initializeEventListeners() {
    const musicToggle = document.getElementById('music-toggle');
    const backgroundMusic = document.getElementById('background-music');
    
    // 背景音乐控制
    musicToggle.addEventListener('click', function() {
        toggleBackgroundMusic();
    });
    
    // 处理音频加载错误，使用备用音效
    backgroundMusic.addEventListener('error', function() {
        console.log('背景音乐文件加载失败，使用Web Audio API备用音效');
        // 如果音乐文件不存在，使用Web Audio API生成的音效
        if (!audioContext) {
            initializeAudio();
        }
    });
    
    // 音频加载成功时的处理
    backgroundMusic.addEventListener('canplaythrough', function() {
        console.log('背景音乐文件加载成功');
    });
    
    const restartBtn = document.getElementById('restart-btn');
    restartBtn.addEventListener('click', function() {
        restartAnimation();
    });
    
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    fullscreenBtn.addEventListener('click', function() {
        toggleFullscreen();
    });
    
    document.addEventListener('click', function(e) {
        if (e.target.closest('.controls')) return;
        createClickEffect(e.clientX, e.clientY);
    });
    
    window.addEventListener('resize', function() {
        if (renderer) {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }
        
        const starCanvas = document.getElementById('starfield');
        const fireworksCanvas = document.getElementById('fireworks');
        
        starCanvas.width = window.innerWidth;
        starCanvas.height = window.innerHeight;
        fireworksCanvas.width = window.innerWidth;
        fireworksCanvas.height = window.innerHeight;
    });
}

function restartAnimation() {
    animationPhase = 'handDrawing';
    
    const svgContainer = document.getElementById('svg-container');
    const threejsContainer = document.getElementById('threejs-container');
    const messageContainer = document.getElementById('message-container');
    
    svgContainer.classList.remove('fade-out');
    threejsContainer.classList.remove('show');
    messageContainer.classList.remove('show');
    
    fireworks.length = 0;
    
    // 重新生成完美的爱心路径
    generatePerfectHeartPath();
    
    setTimeout(function() {
        startHandDrawingAnimation();
    }, 500);
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(function(e) {
            console.log('全屏失败:', e);
        });
    } else {
        document.exitFullscreen();
    }
}

function createClickEffect(x, y) {
    const ripple = document.createElement('div');
    ripple.style.position = 'fixed';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = '0px';
    ripple.style.height = '0px';
    ripple.style.borderRadius = '50%';
    ripple.style.border = '2px solid rgba(255, 107, 157, 0.8)';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '1000';
    ripple.style.transform = 'translate(-50%, -50%)';
    
    document.body.appendChild(ripple);
    
    ripple.animate([
        { width: '0px', height: '0px', opacity: 1 },
        { width: '100px', height: '100px', opacity: 0 }
    ], {
        duration: 600,
        easing: 'ease-out'
    }).onfinish = function() {
        ripple.remove();
    };
    
    if (animationPhase === 'fireworks' || animationPhase === '3dHeart') {
        createFireworkAt(x, y);
    }
}

function createFireworkAt(x, y) {
    const firework = {
        x: x,
        y: y,
        targetY: y,
        speed: 0,
        particles: [],
        exploded: false,
        color: 'hsl(' + Math.random() * 360 + ', 100%, 60%)'
    };
    
    explodeFirework(firework);
    fireworks.push(firework);
}

// Web Audio API 音乐生成
function initializeAudio() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
        console.log('Web Audio API 不支持');
        return false;
    }
    return true;
}

// 显示音乐提示
function showMusicPrompt() {
    const musicToggle = document.getElementById('music-toggle');
    if (musicToggle) {
        // 添加脉冲动画提示用户点击
        musicToggle.classList.add('music-prompt');
        musicToggle.title = '点击播放背景音乐 🎵';
        
        // 添加文字提示
        const promptText = document.createElement('div');
        promptText.className = 'music-prompt-text';
        promptText.textContent = '点击播放音乐';
        promptText.style.cssText = `
            position: absolute;
            bottom: 60px;
            right: 0;
            background: rgba(255, 107, 157, 0.9);
            color: white;
            padding: 8px 12px;
            border-radius: 20px;
            font-size: 12px;
            white-space: nowrap;
            pointer-events: none;
            animation: fadeInOut 3s ease-in-out;
            z-index: 10;
        `;
        
        musicToggle.parentElement.appendChild(promptText);
        
        // 8秒后移除提示动画和文字
        setTimeout(() => {
            musicToggle.classList.remove('music-prompt');
            if (promptText.parentElement) {
                promptText.parentElement.removeChild(promptText);
            }
        }, 8000);
    }
}

// 播放背景音乐
function playBackgroundMusic() {
    const backgroundMusic = document.getElementById('background-music');
    
    console.log('尝试播放背景音乐...');
    console.log('音频元素存在:', !!backgroundMusic);
    console.log('用户已交互:', hasUserInteracted);
    
    // 首先尝试播放HTML音频元素
    if (backgroundMusic) {
        // 设置音频属性
        backgroundMusic.volume = 0.3; // 设置适中的音量
        backgroundMusic.loop = true;  // 循环播放
        
        // 预加载音频（如果还没有加载）
        if (backgroundMusic.readyState === 0) {
            console.log('开始预加载音频文件...');
            backgroundMusic.preload = 'auto';
            backgroundMusic.load(); // 手动加载音频
        }
        
        // 添加事件监听器（只添加一次）
        if (!backgroundMusic.hasAttribute('data-listeners-added')) {
            backgroundMusic.addEventListener('loadstart', () => {
                console.log('音频开始加载');
            });
            
            backgroundMusic.addEventListener('canplay', () => {
                console.log('音频文件加载完成，可以播放');
            });
            
            backgroundMusic.addEventListener('loadeddata', () => {
                console.log('音频数据加载完成');
            });
            
            backgroundMusic.addEventListener('error', (e) => {
                console.error('音频加载错误:', e.target.error);
                console.log('音频文件不存在或格式不支持，切换到Web Audio API备用音效');
                playWebAudioBackground();
            });
            
            backgroundMusic.setAttribute('data-listeners-added', 'true');
        }
        
        // 等待音频准备就绪后播放
        const attemptPlay = () => {
            const playPromise = backgroundMusic.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    console.log('背景音乐播放成功');
                    isMusicPlaying = true;
                    updateMusicToggle();
                    hideMusicPrompt();
                }).catch((error) => {
                    console.log('音频播放失败，错误类型:', error.name);
                    console.log('错误信息:', error.message);
                    
                    // 如果是因为用户交互策略失败，提示用户
                    if (error.name === 'NotAllowedError') {
                        console.log('浏览器阻止了音频播放，需要用户交互');
                        if (!hasUserInteracted) {
                            console.log('显示用户交互提示');
                            showMusicPrompt();
                            return;
                        }
                    }
                    
                    console.log('使用Web Audio API备用音效');
                    playWebAudioBackground();
                });
            }
        };
        
        // 如果音频已经准备好，立即播放
        if (backgroundMusic.readyState >= 2) {
            attemptPlay();
        } else {
            // 等待音频加载完成
            backgroundMusic.addEventListener('canplay', attemptPlay, { once: true });
        }
    } else {
        console.log('未找到音频元素，使用Web Audio API备用音效');
        playWebAudioBackground();
    }
}

// 隐藏音乐提示
function hideMusicPrompt() {
    const musicToggle = document.getElementById('music-toggle');
    if (musicToggle) {
        musicToggle.classList.remove('music-prompt');
    }
}

// Web Audio API备用背景音效
function playWebAudioBackground() {
    if (!audioContext) {
        initializeAudio();
    }
    
    if (backgroundMusicNodes.length > 0) {
        backgroundMusicNodes.forEach(node => {
            if (node.stop) {
                node.stop();
            }
        });
        backgroundMusicNodes = [];
    }
    
    console.log('使用Web Audio API生成备用音效');
    
    // 创建柔和的背景音乐
    const frequencies = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
    
    frequencies.forEach((freq, index) => {
        setTimeout(() => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.05, audioContext.currentTime + 0.5);
            gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 3);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 3);
            
            backgroundMusicNodes.push(oscillator);
        }, index * 800);
    });
    
    isMusicPlaying = true;
    updateMusicToggle();
    hideMusicPrompt();
    
    // 循环播放备用音效
    setTimeout(() => {
        if (isMusicPlaying) {
            playWebAudioBackground();
        }
    }, 4000);
}

function playTone(frequency, duration, volume, type = 'sine') {
    if (!audioContext) return;
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    oscillator.type = type;
    
    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, audioContext.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
    
    backgroundMusicNodes.push({ oscillator, gainNode });
}

// 切换背景音乐
function toggleBackgroundMusic() {
    const backgroundMusic = document.getElementById('background-music');
    
    if (isMusicPlaying) {
        // 停止音乐
        if (backgroundMusic && !backgroundMusic.paused) {
            backgroundMusic.pause();
        }
        stopBackgroundMusic();
        isMusicPlaying = false;
    } else {
        // 开始播放音乐
        playBackgroundMusic();
    }
    
    updateMusicToggle();
}

// 停止背景音乐
function stopBackgroundMusic() {
    const backgroundMusic = document.getElementById('background-music');
    
    // 停止HTML音频
    if (backgroundMusic && !backgroundMusic.paused) {
        backgroundMusic.pause();
        backgroundMusic.currentTime = 0;
    }
    
    // 停止Web Audio API音效
    backgroundMusicNodes.forEach(node => {
        try {
            node.oscillator.stop();
        } catch (e) {}
    });
    backgroundMusicNodes = [];
}

// 鼠标跟随粒子效果
function initializeMouseEffects() {
    document.addEventListener('mousemove', function(e) {
        if (animationPhase === '3dHeart' || animationPhase === 'fireworks') {
            createMouseTrailParticle(e.clientX, e.clientY);
        }
    });
}

function createMouseTrailParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'mouse-trail-particle';
    particle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 6px;
        height: 6px;
        background: radial-gradient(circle, #ff6b9d 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 1000;
        animation: mouseTrailFloat 1s ease-out forwards;
    `;
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 1000);
}

// 检查点是否在爱心内部的辅助函数
function isInsideHeart(x, y) {
    // 爱心方程的简化版本
    // 将爱心分为上下两部分进行检查
    
    // 上半部分：两个圆形
    const leftCircleX = -8;
    const rightCircleX = 8;
    const circleY = 5;
    const circleRadius = 10;
    
    const leftDist = Math.sqrt((x - leftCircleX) * (x - leftCircleX) + (y - circleY) * (y - circleY));
    const rightDist = Math.sqrt((x - rightCircleX) * (x - rightCircleX) + (y - circleY) * (y - circleY));
    
    // 下半部分：三角形区域
    const bottomY = -15;
    const topY = 0;
    
    if (y > topY) {
        // 上半部分：在任一圆内
        return leftDist <= circleRadius || rightDist <= circleRadius;
    } else if (y >= bottomY) {
        // 下半部分：三角形区域
        const ratio = (topY - y) / (topY - bottomY);
        const maxWidth = 16 * (1 - ratio);
        return Math.abs(x) <= maxWidth;
    }
    
    return false;
}

// 增强的3D粒子系统
function createEnhanced3DParticles() {
    if (!scene) return;
    
    const particleCount = 4000; // 大幅增加粒子数量以创建实心效果
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    
    // 创建实心爱心形状的粒子分布
    for (let i = 0; i < particleCount; i++) {
        let heartX, heartY;
        
        // 使用两种方法混合：边缘粒子和内部填充粒子
        if (i < particleCount * 0.4) {
            // 40%的粒子用于边缘轮廓
            const t = (i / (particleCount * 0.4)) * Math.PI * 2;
            heartX = 16 * Math.pow(Math.sin(t), 3);
            heartY = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
            
            // 边缘粒子位置精确，增加缩放比例
            positions[i * 3] = heartX * 0.12 + (Math.random() - 0.5) * 0.15;
            positions[i * 3 + 1] = heartY * 0.12 + (Math.random() - 0.5) * 0.15;
        } else {
            // 60%的粒子用于填充内部
            let attempts = 0;
            do {
                // 在边界框内随机生成点，增加范围以匹配放大的爱心
                const x = (Math.random() - 0.5) * 4.5;
                const y = (Math.random() - 0.5) * 3.8;
                
                // 检查点是否在爱心内部
                const heartCheck = isInsideHeart(x / 0.12, y / 0.12);
                if (heartCheck) {
                    positions[i * 3] = x;
                    positions[i * 3 + 1] = y;
                    break;
                }
                attempts++;
            } while (attempts < 50);
            
            // 如果无法找到合适位置，使用边缘位置
            if (attempts >= 50) {
                const t = Math.random() * Math.PI * 2;
                heartX = 16 * Math.pow(Math.sin(t), 3);
                heartY = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
                positions[i * 3] = heartX * 0.12;
                positions[i * 3 + 1] = heartY * 0.12;
            }
        }
        
        positions[i * 3 + 2] = (Math.random() - 0.5) * 0.6; // 减小Z轴分布
        
        // 浪漫的粉红色系渐变 (#ff6b9d, #ff8fab, #ffb3c6)
        const progress = i / particleCount;
        
        // 从深粉色到浅粉色的渐变
        if (progress < 0.33) {
            // 深粉色 #ff6b9d
            colors[i * 3] = 1.0;     // R
            colors[i * 3 + 1] = 0.42; // G
            colors[i * 3 + 2] = 0.62; // B
        } else if (progress < 0.66) {
            // 中粉色 #ff8fab
            colors[i * 3] = 1.0;     // R
            colors[i * 3 + 1] = 0.56; // G
            colors[i * 3 + 2] = 0.67; // B
        } else {
            // 浅粉色 #ffb3c6
            colors[i * 3] = 1.0;     // R
            colors[i * 3 + 1] = 0.70; // G
            colors[i * 3 + 2] = 0.78; // B
        }
        
        // 添加一些随机变化让颜色更自然
        const colorVariation = (Math.random() - 0.5) * 0.1;
        colors[i * 3 + 1] += colorVariation;
        colors[i * 3 + 2] += colorVariation;
        
        // 为实心效果调整粒子大小，让密集的粒子更精致
        sizes[i] = Math.random() * 0.6 + 0.2;
    }
    
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    const material = new THREE.ShaderMaterial({
        uniforms: {
            time: { value: 0 }
        },
        vertexShader: `
            attribute float size;
            varying vec3 vColor;
            uniform float time;
            
            void main() {
                vColor = color;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                // 大幅减小粒子屏幕大小，创造精致的小星星效果
                gl_PointSize = size * (40.0 / -mvPosition.z) * (1.0 + sin(time + position.x * 2.0) * 0.1);
                gl_Position = projectionMatrix * mvPosition;
            }
        `,
        fragmentShader: `
            varying vec3 vColor;
            
            void main() {
                vec2 center = gl_PointCoord - vec2(0.5);
                float distance = length(center);
                
                // 为小粒子优化的精致星星发光效果
                float star = 0.0;
                
                // 更亮的中心核心
                star += 1.5 / (distance * 25.0 + 1.0);
                
                // 精致的十字光芒
                float cross = max(
                    1.0 / (abs(center.x) * 50.0 + 1.0),
                    1.0 / (abs(center.y) * 50.0 + 1.0)
                );
                star += cross * 0.4;
                
                // 细腻的X形光芒
                float diagonal = max(
                    1.0 / (abs(center.x + center.y) * 40.0 + 1.0),
                    1.0 / (abs(center.x - center.y) * 40.0 + 1.0)
                );
                star += diagonal * 0.25;
                
                // 温柔的外发光
                float glow = 1.2 / (distance * 12.0 + 1.0);
                star += glow * 0.15;
                
                // 限制亮度并添加适合小粒子的透明度
                star = min(star, 1.2);
                float alpha = star * 0.7; // 稍微提高透明度让小粒子更明显
                
                // 增强颜色亮度让小粒子更闪亮
                vec3 enhancedColor = vColor * (1.2 + star * 0.6);
                
                gl_FragColor = vec4(enhancedColor, alpha);
            }
        `,
        transparent: true,
        vertexColors: true
    });
    
    if (particles) {
        scene.remove(particles);
    }
    
    particles = new THREE.Points(geometry, material);
    scene.add(particles);
    
    return particles;
}

// 增强的烟花效果
function createEnhancedFirework() {
    const colors = [
        '#ff6b9d', '#ff8fab', '#ffa8cc', '#ffb3d1', 
        '#c77dff', '#e0aaff', '#f72585', '#b5179e'
    ];
    
    const firework = {
        x: Math.random() * window.innerWidth,
        y: window.innerHeight,
        targetY: Math.random() * window.innerHeight * 0.5 + 100,
        speed: Math.random() * 3 + 5,
        particles: [],
        exploded: false,
        color: colors[Math.floor(Math.random() * colors.length)],
        trail: []
    };
    
    return firework;
}

// 更新音乐切换按钮状态
function updateMusicToggle() {
    const musicToggle = document.getElementById('music-toggle');
    if (musicToggle) {
        if (isMusicPlaying) {
            musicToggle.innerHTML = '<span class="music-icon">🎵</span>';
            musicToggle.title = '点击暂停背景音乐';
            musicToggle.classList.add('playing');
        } else {
            musicToggle.innerHTML = '<span class="music-icon">🔇</span>';
            musicToggle.title = '点击播放背景音乐';
            musicToggle.classList.remove('playing');
        }
    }
}

// 初始化所有增强功能
function initializeEnhancements() {
    initializeAudio();
    initializeMouseEffects();
    updateMusicToggle();
    addMobileOptimizations();
    
    // 添加CSS动画样式
    const style = document.createElement('style');
    style.textContent = `
        @keyframes mouseTrailFloat {
            0% {
                opacity: 1;
                transform: scale(1);
            }
            100% {
                opacity: 0;
                transform: scale(0) translateY(-50px);
            }
        }
        
        .enhanced-particle {
            position: absolute;
            width: 4px;
            height: 4px;
            background: radial-gradient(circle, #ff6b9d 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            animation: enhancedFloat 3s ease-out forwards;
        }
        
        @keyframes enhancedFloat {
            0% {
                opacity: 1;
                transform: scale(1) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: scale(0) rotate(360deg) translateY(-100px);
            }
        }
    `;
    document.head.appendChild(style);
}