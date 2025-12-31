// ==================== Toast 提示 ====================
function showToast(message, type = '') {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.className = 'toast ' + type;
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => toast.classList.remove('show'), 2500);
}

// ==================== 加载动画 ====================
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('hidden');
    }, 1800);
});

// ==================== 粒子背景 ====================
const particlesCanvas = document.getElementById('particles');
let particlesCtx = null;
let particles = [];

if (particlesCanvas) {
    particlesCtx = particlesCanvas.getContext('2d');

    function resizeParticlesCanvas() {
        particlesCanvas.width = window.innerWidth;
        particlesCanvas.height = window.innerHeight;
    }
    resizeParticlesCanvas();
    window.addEventListener('resize', resizeParticlesCanvas);

    class BackgroundParticle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * particlesCanvas.width;
            this.y = Math.random() * particlesCanvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > particlesCanvas.width ||
                this.y < 0 || this.y > particlesCanvas.height) {
                this.reset();
            }
        }
        draw() {
            particlesCtx.beginPath();
            particlesCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            particlesCtx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            particlesCtx.fill();
        }
    }

    // 创建粒子
    for (let i = 0; i < 50; i++) {
        particles.push(new BackgroundParticle());
    }

    function animateParticles() {
        particlesCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();
}

// ==================== 倒计时功能 ====================
const countdownSound = document.getElementById('countdown-sound');
const celebrateSound = document.getElementById('celebrate-sound');
let lastCountdownSecond = -1;
let celebrationTriggered = false;

function updateCountdown() {
    const newYear = new Date('2026-01-01T00:00:00');
    const now = new Date();
    const diff = newYear - now;

    if (diff <= 0) {
        document.getElementById('countdown').classList.add('hidden');
        document.getElementById('new-year-message').classList.remove('hidden');
        document.querySelector('.scroll-hint').style.display = 'none';
        if (!celebrationTriggered) {
            celebrationTriggered = true;
            triggerCelebration();
            // 播放庆祝音效
            if (celebrateSound) {
                celebrateSound.play().catch(() => {});
            }
        }
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

    // 最后10秒倒计时音效
    const totalSeconds = Math.floor(diff / 1000);
    if (totalSeconds <= 10 && totalSeconds > 0 && totalSeconds !== lastCountdownSecond) {
        lastCountdownSecond = totalSeconds;
        if (countdownSound) {
            countdownSound.currentTime = 0;
            countdownSound.play().catch(() => {});
        }
    }
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ==================== 雪花效果 ====================
const snowContainer = document.getElementById('snow-container');
let snowEnabled = true;
const snowflakeChars = ['❄', '❅', '❆', '✦', '✧', '•'];

function createSnowflakes() {
    snowContainer.innerHTML = '';
    if (!snowEnabled) return;

    for (let i = 0; i < 40; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = snowflakeChars[Math.floor(Math.random() * snowflakeChars.length)];
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = (Math.random() * 4 + 6) + 's';
        snowflake.style.animationDelay = Math.random() * 8 + 's';
        snowflake.style.fontSize = (Math.random() * 12 + 8) + 'px';
        snowflake.style.opacity = Math.random() * 0.6 + 0.3;
        snowContainer.appendChild(snowflake);
    }
}
createSnowflakes();

// 雪花开关
document.getElementById('snow-btn').addEventListener('click', function() {
    snowEnabled = !snowEnabled;
    this.classList.toggle('active', snowEnabled);
    if (snowEnabled) {
        createSnowflakes();
    } else {
        snowContainer.innerHTML = '';
    }
});

// ==================== 流星效果 ====================
function createMeteor() {
    const container = document.getElementById('meteors');
    const meteor = document.createElement('div');
    meteor.className = 'meteor';
    meteor.style.left = Math.random() * 100 + 'vw';
    meteor.style.top = Math.random() * 30 + 'vh';
    container.appendChild(meteor);
    setTimeout(() => meteor.remove(), 1000);
}

setInterval(() => {
    if (Math.random() < 0.3) createMeteor();
}, 2000);

// ==================== 烟花效果 ====================
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let fireworksActive = false;

// 烟花设置
let selectedShape = 'circle';
let selectedColor = 'rainbow';

const colorPresets = {
    rainbow: null, // 使用随机颜色
    red: ['#ff6b6b', '#ff4757', '#ff3838'],
    gold: ['#ffd93d', '#ffbe0b', '#ffc048'],
    blue: ['#4d96ff', '#3b82f6', '#60a5fa'],
    green: ['#6bcb77', '#10b981', '#34d399'],
    pink: ['#ff69b4', '#ff85c0', '#ffa6d0']
};

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor(x, y, color, velocity) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.velocity = velocity || {
            x: (Math.random() - 0.5) * 10,
            y: (Math.random() - 0.5) * 10
        };
        this.alpha = 1;
        this.decay = Math.random() * 0.02 + 0.008;
        this.gravity = 0.08;
        this.friction = 0.98;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.velocity.x *= this.friction;
        this.velocity.y *= this.friction;
        this.velocity.y += this.gravity;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= this.decay;
    }
}

class Firework {
    constructor(x, targetY, shape = 'circle') {
        this.x = x || Math.random() * canvas.width;
        this.y = canvas.height;
        this.targetY = targetY || Math.random() * canvas.height * 0.4 + 50;
        this.velocity = { x: 0, y: -10 - Math.random() * 5 };

        // 根据选择的颜色设置
        if (selectedColor === 'rainbow' || !colorPresets[selectedColor]) {
            this.colors = [
                `hsl(${Math.random() * 360}, 100%, 60%)`,
                `hsl(${Math.random() * 360}, 100%, 70%)`,
                `hsl(${Math.random() * 360}, 100%, 50%)`
            ];
        } else {
            this.colors = colorPresets[selectedColor];
        }

        this.color = this.colors[0];
        this.exploded = false;
        this.particles = [];
        this.trail = [];
        this.shape = shape; // 'circle', 'heart', 'star'
    }

    draw() {
        if (!this.exploded) {
            // 绘制尾迹
            this.trail.forEach((pos, i) => {
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, 2 * (i / this.trail.length), 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 200, 100, ${i / this.trail.length * 0.5})`;
                ctx.fill();
            });
            // 绘制烟花弹
            ctx.beginPath();
            ctx.arc(this.x, this.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#ffd93d';
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#ffd93d';
            ctx.fill();
        }
        this.particles.forEach(p => p.draw());
    }

    update() {
        if (!this.exploded) {
            this.trail.push({ x: this.x, y: this.y });
            if (this.trail.length > 10) this.trail.shift();

            this.y += this.velocity.y;
            this.velocity.y += 0.1;

            if (this.y <= this.targetY || this.velocity.y >= 0) {
                this.explode();
            }
        }
        this.particles.forEach(p => p.update());
        this.particles = this.particles.filter(p => p.alpha > 0);
    }

    explode() {
        this.exploded = true;

        if (this.shape === 'heart') {
            this.createHeartShape();
        } else if (this.shape === 'star') {
            this.createStarShape();
        } else {
            this.createCircleShape();
        }
    }

    createCircleShape() {
        const particleCount = 100 + Math.random() * 50;
        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 / particleCount) * i;
            const speed = Math.random() * 8 + 4;
            const color = this.colors[Math.floor(Math.random() * this.colors.length)];
            this.particles.push(new Particle(
                this.x, this.y, color,
                { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed }
            ));
        }
    }

    createHeartShape() {
        const color = this.colors[0];
        for (let t = 0; t < Math.PI * 2; t += 0.1) {
            const scale = 8;
            const hx = 16 * Math.pow(Math.sin(t), 3);
            const hy = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
            this.particles.push(new Particle(
                this.x, this.y, color,
                { x: hx * scale * 0.15, y: hy * scale * 0.15 }
            ));
        }
    }

    createStarShape() {
        const color = this.colors[0];
        const points = 5;
        for (let i = 0; i < points * 2; i++) {
            const angle = (Math.PI * 2 / (points * 2)) * i - Math.PI / 2;
            const radius = i % 2 === 0 ? 10 : 4;
            for (let j = 0; j < 8; j++) {
                const speed = radius * (0.5 + j * 0.15);
                this.particles.push(new Particle(
                    this.x, this.y, color,
                    { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed }
                ));
            }
        }
    }

    isDone() {
        return this.exploded && this.particles.length === 0;
    }
}

let fireworks = [];
let animationId = null;

function animateFireworks() {
    if (fireworks.length === 0 && !fireworksActive) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        animationId = null;
        return;
    }

    // 清除画布 - 使用透明背景保持原有背景色
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (fireworksActive && Math.random() < 0.06) {
        fireworks.push(new Firework());
    }

    fireworks.forEach(f => {
        f.draw();
        f.update();
    });
    fireworks = fireworks.filter(f => !f.isDone());

    animationId = requestAnimationFrame(animateFireworks);
}

function triggerCelebration() {
    fireworksActive = true;
    if (!animationId) animateFireworks();

    // 播放音乐
    const bgMusic = document.getElementById('bg-music');
    bgMusic.play().catch(() => {});
    document.getElementById('music-btn').classList.add('playing');
}

// 烟花按钮 - 使用选择的形状
document.getElementById('firework-btn').addEventListener('click', () => {
    const shapes = ['circle', 'heart', 'star'];
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            let shape = selectedShape;
            if (selectedShape === 'random') {
                shape = shapes[Math.floor(Math.random() * shapes.length)];
            }
            fireworks.push(new Firework(
                Math.random() * canvas.width * 0.6 + canvas.width * 0.2,
                null,
                shape
            ));
        }, i * 200);
    }
    if (!animationId) {
        animationId = requestAnimationFrame(animateFireworks);
    }
});

// 点击页面放烟花
document.addEventListener('click', (e) => {
    if (e.target.closest('#music-control') ||
        e.target.closest('#firework-btn') ||
        e.target.closest('#firework-settings') ||
        e.target.closest('#firework-settings-btn') ||
        e.target.closest('.main-content')) return;

    const shapes = ['circle', 'heart', 'star'];
    let shape = selectedShape;
    if (selectedShape === 'random') {
        shape = shapes[Math.floor(Math.random() * shapes.length)];
    }
    fireworks.push(new Firework(e.clientX, e.clientY, shape));
    if (!animationId) {
        animationId = requestAnimationFrame(animateFireworks);
    }
});

// ==================== 打字机效果 ====================
const wishMessage = `亲爱的朋友，

感谢你这一年的陪伴与支持，
每一个与你共度的时刻都弥足珍贵。

愿新的一年里，
你的每一天都充满阳光与希望，
每一个梦想都能如愿以偿。

2026，我们继续携手前行！`;

let typewriterIndex = 0;
const typewriterElement = document.getElementById('typewriter-text');

function typeWriter() {
    if (typewriterIndex < wishMessage.length) {
        typewriterElement.innerHTML += wishMessage.charAt(typewriterIndex) === '\n'
            ? '<br>'
            : wishMessage.charAt(typewriterIndex);
        typewriterIndex++;
        setTimeout(typeWriter, 50);
    }
}

// 当祝福区域可见时开始打字
let typewriterStarted = false;

// ==================== 滚动动画 ====================
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // 启动打字机效果
            if (entry.target.id === 'wishes-section' && !typewriterStarted) {
                typewriterStarted = true;
                setTimeout(typeWriter, 500);
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-section').forEach(section => {
    observer.observe(section);
});

document.querySelectorAll('.timeline-item').forEach(item => {
    observer.observe(item);
});

// ==================== 浮动爱心 ====================
function createFloatingHeart() {
    const container = document.getElementById('floating-hearts');
    if (!container) return;

    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = '❤';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.bottom = '0';
    heart.style.fontSize = (Math.random() * 15 + 10) + 'px';
    container.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
}

setInterval(createFloatingHeart, 800);

// ==================== 愿望墙功能 ====================
const wishInput = document.getElementById('wish-input');
const addWishBtn = document.getElementById('add-wish-btn');
const wishWall = document.getElementById('wish-wall');

function loadWishes() {
    const wishes = JSON.parse(localStorage.getItem('newYearWishes2025') || '[]');
    wishes.forEach((wish, index) => addWishToWall(wish, false, index));
}

function addWishToWall(text, save = true, index = null) {
    const note = document.createElement('div');
    note.className = 'wish-note';
    note.innerHTML = `
        ${text}
        <button class="delete-wish"><i class="fas fa-times"></i></button>
    `;
    note.style.animationDelay = Math.random() * 2 + 's';

    // 删除功能
    note.querySelector('.delete-wish').addEventListener('click', (e) => {
        e.stopPropagation();
        note.remove();
        const wishes = JSON.parse(localStorage.getItem('newYearWishes2025') || '[]');
        const idx = wishes.indexOf(text);
        if (idx > -1) {
            wishes.splice(idx, 1);
            localStorage.setItem('newYearWishes2025', JSON.stringify(wishes));
        }
        showToast('愿望已删除');
    });

    wishWall.appendChild(note);

    if (save) {
        const wishes = JSON.parse(localStorage.getItem('newYearWishes2025') || '[]');
        wishes.push(text);
        localStorage.setItem('newYearWishes2025', JSON.stringify(wishes));
    }
}

addWishBtn.addEventListener('click', () => {
    const text = wishInput.value.trim();
    if (text) {
        addWishToWall(text);
        wishInput.value = '';

        // 添加时放一个小烟花
        fireworks.push(new Firework(
            window.innerWidth / 2,
            window.innerHeight * 0.3
        ));
        if (!animationId) animateFireworks();
    }
});

wishInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addWishBtn.click();
});

// 初始化愿望
if (!localStorage.getItem('newYearWishes2025')) {
    ['新年快乐！', '万事如意', '心想事成', '2025发大财'].forEach(w => addWishToWall(w));
}
loadWishes();

// ==================== 签名画板 ====================
const sigCanvas = document.getElementById('signature-canvas');
const sigCtx = sigCanvas.getContext('2d');
let isDrawing = false;
let lastX = 0;
let lastY = 0;

function resizeSigCanvas() {
    const rect = sigCanvas.getBoundingClientRect();
    sigCanvas.width = rect.width;
    sigCanvas.height = rect.height;
    sigCtx.strokeStyle = '#ffd93d';
    sigCtx.lineWidth = 3;
    sigCtx.lineCap = 'round';
    sigCtx.lineJoin = 'round';
}
resizeSigCanvas();
window.addEventListener('resize', resizeSigCanvas);

function getPos(e) {
    const rect = sigCanvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
        x: clientX - rect.left,
        y: clientY - rect.top
    };
}

function startDrawing(e) {
    isDrawing = true;
    const pos = getPos(e);
    lastX = pos.x;
    lastY = pos.y;
}

function draw(e) {
    if (!isDrawing) return;
    e.preventDefault();

    const pos = getPos(e);
    sigCtx.beginPath();
    sigCtx.moveTo(lastX, lastY);
    sigCtx.lineTo(pos.x, pos.y);
    sigCtx.stroke();
    lastX = pos.x;
    lastY = pos.y;
}

function stopDrawing() {
    isDrawing = false;
}

sigCanvas.addEventListener('mousedown', startDrawing);
sigCanvas.addEventListener('mousemove', draw);
sigCanvas.addEventListener('mouseup', stopDrawing);
sigCanvas.addEventListener('mouseout', stopDrawing);
sigCanvas.addEventListener('touchstart', startDrawing);
sigCanvas.addEventListener('touchmove', draw);
sigCanvas.addEventListener('touchend', stopDrawing);

document.getElementById('clear-signature').addEventListener('click', () => {
    sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
});

document.getElementById('save-signature').addEventListener('click', () => {
    const dataUrl = sigCanvas.toDataURL();
    const signatures = JSON.parse(localStorage.getItem('signatures2025') || '[]');
    signatures.push(dataUrl);
    localStorage.setItem('signatures2025', JSON.stringify(signatures));

    displaySignature(dataUrl);
    sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
});

function displaySignature(dataUrl) {
    const container = document.getElementById('saved-signatures');
    const div = document.createElement('div');
    div.className = 'saved-sig';
    const img = document.createElement('img');
    img.src = dataUrl;
    div.appendChild(img);
    container.appendChild(div);
}

// 加载保存的签名
JSON.parse(localStorage.getItem('signatures2025') || '[]').forEach(displaySignature);

// ==================== 背景音乐控制 ====================
const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.classList.remove('playing');
    } else {
        bgMusic.play().catch(() => {});
        musicBtn.classList.add('playing');
    }
    isPlaying = !isPlaying;
});

// ==================== 灯箱功能 ====================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

document.querySelector('.lightbox-close').addEventListener('click', () => {
    lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

// ==================== 平滑滚动 ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// ==================== 滚动进度条 ====================
const scrollProgress = document.getElementById('scroll-progress');
const backToTop = document.getElementById('back-to-top');

if (scrollProgress && backToTop) {
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = progress + '%';

        // 返回顶部按钮显示/隐藏
        if (scrollTop > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ==================== 鼠标跟随特效 ====================
const cursorGlow = document.getElementById('cursor-glow');
if (cursorGlow) {
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });
}

// ==================== 全屏模式 ====================
const fullscreenBtn = document.getElementById('fullscreen-btn');
if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
            fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
        } else {
            document.exitFullscreen();
            fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
        }
    });

    document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement) {
            fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
        }
    });
}

// ==================== 分享功能 ====================
const shareBtn = document.getElementById('share-btn');
const shareModal = document.getElementById('share-modal');

if (shareBtn && shareModal) {
    shareBtn.addEventListener('click', () => {
        shareModal.classList.add('active');
    });

    const modalClose = shareModal.querySelector('.modal-close');
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            shareModal.classList.remove('active');
        });
    }

    shareModal.addEventListener('click', (e) => {
        if (e.target === shareModal) shareModal.classList.remove('active');
    });

    document.querySelectorAll('.share-option').forEach(btn => {
        btn.addEventListener('click', function() {
            const platform = this.dataset.platform;
            const url = encodeURIComponent(window.location.href);
            const title = encodeURIComponent('2025新年快乐！');

            if (platform === 'copy') {
                navigator.clipboard.writeText(window.location.href).then(() => {
                    showToast('链接已复制！', 'success');
                    shareModal.classList.remove('active');
                });
            } else if (platform === 'weibo') {
                window.open(`https://service.weibo.com/share/share.php?url=${url}&title=${title}`);
            } else if (platform === 'qq') {
                window.open(`https://connect.qq.com/widget/shareqq/index.html?url=${url}&title=${title}`);
            } else {
                showToast('请截图分享到微信', 'success');
            }
        });
    });
}

// ==================== 照片上传功能 ====================
function createPhotoWithDelete(placeholder, src) {
    const id = placeholder.dataset.id;
    placeholder.innerHTML = `
        <img src="${src}" alt="回忆照片">
        <button class="delete-photo"><i class="fas fa-trash"></i></button>
    `;
    placeholder.querySelector('.delete-photo').addEventListener('click', function(e) {
        e.stopPropagation();
        const photos = JSON.parse(localStorage.getItem('photos2025') || '{}');
        delete photos[id];
        localStorage.setItem('photos2025', JSON.stringify(photos));
        placeholder.innerHTML = `<div class="photo-inner"><i class="fas fa-image"></i><span>添加照片</span></div>`;
        initPhotoUpload(placeholder);
        showToast('照片已删除');
    });
}

function initPhotoUpload(placeholder) {
    let input = placeholder.querySelector('.photo-input');
    if (!input) {
        input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.className = 'photo-input';
        placeholder.appendChild(input);
    }

    placeholder.onclick = function(e) {
        if (e.target.closest('.delete-photo')) return;
        const img = this.querySelector('img');
        if (img) {
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
        } else {
            input.click();
        }
    };

    input.onchange = function() {
        if (this.files && this.files[0]) {
            const reader = new FileReader();
            reader.onload = (e) => {
                createPhotoWithDelete(placeholder, e.target.result);
                const id = placeholder.dataset.id;
                const photos = JSON.parse(localStorage.getItem('photos2025') || '{}');
                photos[id] = e.target.result;
                localStorage.setItem('photos2025', JSON.stringify(photos));
            };
            reader.readAsDataURL(this.files[0]);
        }
    };
}

document.querySelectorAll('.photo-placeholder').forEach(initPhotoUpload);

// 加载保存的照片
const savedPhotos = JSON.parse(localStorage.getItem('photos2025') || '{}');
Object.keys(savedPhotos).forEach(id => {
    const placeholder = document.querySelector(`.photo-placeholder[data-id="${id}"]`);
    if (placeholder) {
        createPhotoWithDelete(placeholder, savedPhotos[id]);
    }
});

// ==================== 目标进度条调节 ====================
document.querySelectorAll('.goal-progress').forEach(progress => {
    const bar = progress.querySelector('.progress-bar');
    const card = progress.closest('.goal-card');
    const title = card.querySelector('h3').textContent;

    // 加载保存的进度
    const savedProgress = JSON.parse(localStorage.getItem('goalProgress2025') || '{}');
    if (savedProgress[title]) {
        bar.style.setProperty('--progress', savedProgress[title] + '%');
    }

    progress.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const percent = Math.round(((e.clientX - rect.left) / rect.width) * 100);
        bar.style.setProperty('--progress', percent + '%');

        // 保存进度
        const saved = JSON.parse(localStorage.getItem('goalProgress2025') || '{}');
        saved[title] = percent;
        localStorage.setItem('goalProgress2025', JSON.stringify(saved));

        showToast(`${title}进度: ${percent}%`);
    });
});

// ==================== 签名颜色选择 ====================
let currentSignatureColor = '#ffd93d';

document.querySelectorAll('.color-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentSignatureColor = this.dataset.color;
        sigCtx.strokeStyle = currentSignatureColor;
    });
});

// ==================== 烟花设置面板 ====================
const fireworkSettings = document.getElementById('firework-settings');
const fireworkSettingsBtn = document.getElementById('firework-settings-btn');

if (fireworkSettingsBtn && fireworkSettings) {
    fireworkSettingsBtn.addEventListener('click', () => {
        fireworkSettings.classList.toggle('active');
    });

    // 关闭按钮
    fireworkSettings.querySelector('.settings-close').addEventListener('click', () => {
        fireworkSettings.classList.remove('active');
    });

    // 形状选择
    document.querySelectorAll('.shape-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.shape-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedShape = this.dataset.shape;
            showToast(`烟花形状: ${this.title}`);
        });
    });

    // 颜色选择
    document.querySelectorAll('.fw-color-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.fw-color-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedColor = this.dataset.color;
            showToast(`烟花颜色: ${this.title}`);
        });
    });

    // 点击外部关闭
    document.addEventListener('click', (e) => {
        if (!e.target.closest('#firework-settings') &&
            !e.target.closest('#firework-settings-btn')) {
            fireworkSettings.classList.remove('active');
        }
    });
}

// ==================== 摇一摇放烟花 ====================
let lastShakeTime = 0;
const shakeThreshold = 15;
let shakeHintShown = false;

// 创建摇一摇提示
const shakeHint = document.createElement('div');
shakeHint.className = 'shake-hint';
shakeHint.textContent = '📱 摇一摇手机放烟花！';
document.body.appendChild(shakeHint);

// 检测是否为移动设备
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// 显示摇一摇提示（仅移动端首次显示）
if (isMobileDevice() && !localStorage.getItem('shakeHintShown')) {
    setTimeout(() => {
        shakeHint.classList.add('show');
        setTimeout(() => {
            shakeHint.classList.remove('show');
            localStorage.setItem('shakeHintShown', 'true');
        }, 3000);
    }, 2000);
}

// 摇一摇事件监听
if (window.DeviceMotionEvent) {
    window.addEventListener('devicemotion', (e) => {
        const acc = e.accelerationIncludingGravity;
        if (!acc) return;

        const totalAcc = Math.sqrt(acc.x * acc.x + acc.y * acc.y + acc.z * acc.z);
        const now = Date.now();

        if (totalAcc > shakeThreshold && now - lastShakeTime > 500) {
            lastShakeTime = now;

            // 放烟花
            const shapes = ['circle', 'heart', 'star'];
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    let shape = selectedShape;
                    if (selectedShape === 'random') {
                        shape = shapes[Math.floor(Math.random() * shapes.length)];
                    }
                    fireworks.push(new Firework(
                        Math.random() * canvas.width,
                        Math.random() * canvas.height * 0.5,
                        shape
                    ));
                }, i * 100);
            }
            if (!animationId) {
                animationId = requestAnimationFrame(animateFireworks);
            }
            showToast('🎆 摇一摇放烟花！');
        }
    });
}
