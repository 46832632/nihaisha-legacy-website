// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
    }
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// 移动端菜单切换（如果有的话）
// 这里可以添加移动端菜单的toggle功能

// 页面加载动画
window.addEventListener('load', function() {
    // 添加淡入效果
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 卡片悬停效果增强
document.querySelectorAll('.achievement-card, .case-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// 下载按钮点击统计（可选）
document.querySelectorAll('.download-btn, .cta-button').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // 这里可以添加下载统计代码
        console.log('下载按钮被点击');
        
        // 如果是外部链接，可以添加追踪
        if (this.getAttribute('href') && this.getAttribute('href').endsWith('.skill')) {
            // 记录下载事件
            console.log('Skill文件下载开始');
        }
    });
});

// 限时免费倒计时（示例：设置一个截止日期）
function updateCountdown() {
    // 设置截止日期（例如：2026年6月18日）
    const endDate = new Date('2026-06-18T23:59:59').getTime();
    const now = new Date().getTime();
    const timeLeft = endDate - now;
    
    if (timeLeft > 0) {
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        // 如果有倒计时显示元素，更新它
        const countdownEl = document.getElementById('countdown');
        if (countdownEl) {
            countdownEl.innerHTML = `${days}天 ${hours}小时 ${minutes}分钟 ${seconds}秒`;
        }
    } else {
        // 限时免费已结束
        const limitedOffer = document.querySelector('.limited-offer');
        if (limitedOffer) {
            limitedOffer.innerHTML = '<i class="fas fa-times-circle"></i> 限时免费已结束';
            limitedOffer.style.background = 'linear-gradient(135deg, #ccc, #999)';
        }
    }
}

// 每秒更新倒计时
setInterval(updateCountdown, 1000);

// 页面加载时立即更新一次
updateCountdown();

// 添加滚动显示动画
function checkScroll() {
    const elements = document.querySelectorAll('.achievement-card, .case-card, .quote-card, .timeline-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', checkScroll);
// 初始检查
checkScroll();

console.log('倪海厦学术传承网站脚本已加载');