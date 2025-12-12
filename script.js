// 导航栏滚动效果
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 25px rgba(106, 171, 156, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(106, 171, 156, 0.1)';
    }
});

// 移动端菜单切换
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            // 关闭移动端菜单
            if (navMenu) {
                navMenu.classList.remove('active');
            }
        }
    });
});

// 滚动动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// 为需要动画的元素添加观察
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.summary-card, .factor-card, .analysis-card, .network-card, .emergency-card, .conclusion-card');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// 图表绘制
function initCharts() {
    // 因子权重图表
    const weightCtx = document.getElementById('weightChart');
    if (weightCtx) {
        const weightChart = new Chart(weightCtx, {
            type: 'bar',
            data: {
                labels: ['公交距离', '地铁距离', 'EVI指数', '道路距离', '水系距离', '高程', '年均降雨量', '坡度', '地形起伏度', '坡向'],
                datasets: [{
                    label: '权重 (%)',
                    data: [17.5, 16.0, 13.3, 8.8, 8.8, 8.8, 8.8, 6.1, 5.9, 5.9],
                    backgroundColor: [
                        'rgba(106, 171, 156, 0.8)',
                        'rgba(106, 171, 156, 0.7)',
                        'rgba(106, 171, 156, 0.6)',
                        'rgba(148, 194, 183, 0.8)',
                        'rgba(148, 194, 183, 0.7)',
                        'rgba(148, 194, 183, 0.6)',
                        'rgba(148, 194, 183, 0.5)',
                        'rgba(106, 171, 156, 0.4)',
                        'rgba(106, 171, 156, 0.3)',
                        'rgba(106, 171, 156, 0.3)'
                    ],
                    borderColor: 'rgba(106, 171, 156, 1)',
                    borderWidth: 1,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#4A6572',
                        bodyColor: '#4A6572',
                        borderColor: '#6AAB9C',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                return '权重: ' + context.parsed.y + '%';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 20,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            },
                            color: '#4A6572'
                        },
                        grid: {
                            color: 'rgba(106, 171, 156, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#4A6572',
                            maxRotation: 45,
                            minRotation: 45
                        },
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // 风险等级统计图表
    const riskCtx = document.getElementById('riskChart');
    if (riskCtx) {
        const riskChart = new Chart(riskCtx, {
            type: 'doughnut',
            data: {
                labels: ['极低敏感区', '低敏感区', '中敏感区', '高敏感区', '极高敏感区'],
                datasets: [{
                    data: [25, 30, 25, 15, 5],
                    backgroundColor: [
                        'rgba(168, 213, 186, 0.8)',
                        'rgba(245, 230, 163, 0.8)',
                        'rgba(245, 166, 35, 0.8)',
                        'rgba(230, 126, 126, 0.8)',
                        'rgba(192, 57, 43, 0.8)'
                    ],
                    borderColor: [
                        '#A8D5BA',
                        '#F5E6A3',
                        '#F5A623',
                        '#E67E7E',
                        '#C0392B'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            usePointStyle: true,
                            color: '#4A6572',
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#4A6572',
                        bodyColor: '#4A6572',
                        borderColor: '#6AAB9C',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                return label + ': ' + value + '%';
                            }
                        }
                    }
                }
            }
        });
    }
}

// 图片路径修复和错误处理
function fixImagePaths() {
    const allImages = document.querySelectorAll('img');
    allImages.forEach(img => {
        // 如果图片加载失败，尝试不同的路径格式
        img.addEventListener('error', function() {
            const src = this.getAttribute('src');
            if (src && src.includes('./图/')) {
                // 尝试不带 ./ 的路径
                const newSrc = src.replace('./图/', '图/');
                this.src = newSrc;
            } else if (src && src.includes('图/')) {
                // 尝试使用 ./ 前缀
                const newSrc = src.replace('图/', './图/');
                this.src = newSrc;
            }
        });
        
        // 确保所有图片都有loading属性
        if (!img.hasAttribute('loading')) {
            img.loading = 'lazy';
        }
    });
}

// 图片懒加载和点击放大
function initImageGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    
    galleryItems.forEach(img => {
        // 懒加载
        img.loading = 'lazy';
        
        // 点击放大
        img.addEventListener('click', function() {
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                cursor: pointer;
                animation: fadeIn 0.3s ease;
            `;
            
            const modalImg = document.createElement('img');
            modalImg.src = this.src;
            modalImg.alt = this.alt;
            modalImg.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
                border-radius: 10px;
                animation: zoomIn 0.3s ease;
            `;
            
            modal.appendChild(modalImg);
            document.body.appendChild(modal);
            
            modal.addEventListener('click', () => {
                modal.remove();
            });
        });
    });
}

// 地图交互
function initMapInteraction() {
    const mapPlaceholder = document.getElementById('mapPlaceholder');
    if (mapPlaceholder) {
        // 添加地图交互提示
        const mapImage = mapPlaceholder.querySelector('.map-image');
        if (mapImage) {
            mapImage.style.cursor = 'grab';
            let isDragging = false;
            let startX, startY, scrollLeft, scrollTop;
            
            mapImage.addEventListener('mousedown', (e) => {
                isDragging = true;
                mapImage.style.cursor = 'grabbing';
                startX = e.pageX - mapPlaceholder.offsetLeft;
                startY = e.pageY - mapPlaceholder.offsetTop;
                scrollLeft = mapPlaceholder.scrollLeft;
                scrollTop = mapPlaceholder.scrollTop;
            });
            
            mapImage.addEventListener('mouseleave', () => {
                isDragging = false;
                mapImage.style.cursor = 'grab';
            });
            
            mapImage.addEventListener('mouseup', () => {
                isDragging = false;
                mapImage.style.cursor = 'grab';
            });
            
            mapImage.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                e.preventDefault();
                const x = e.pageX - mapPlaceholder.offsetLeft;
                const y = e.pageY - mapPlaceholder.offsetTop;
                const walkX = (x - startX) * 2;
                const walkY = (y - startY) * 2;
                mapPlaceholder.scrollLeft = scrollLeft - walkX;
                mapPlaceholder.scrollTop = scrollTop - walkY;
            });
        }
    }
}

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    @keyframes zoomIn {
        from { transform: scale(0.8); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
    }
`;
document.head.appendChild(style);

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    // 首先修复图片路径
    fixImagePaths();
    
    // 检查Chart.js是否加载
    if (typeof Chart !== 'undefined') {
        initCharts();
    } else {
        // 动态加载Chart.js
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/chart.js@3.9.1/dist/chart.min.js';
        script.onload = initCharts;
        document.head.appendChild(script);
    }
    
    initImageGallery();
    initMapInteraction();
    
    // 添加当前活动导航高亮
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
});

// 添加导航链接激活样式
const navStyle = document.createElement('style');
navStyle.textContent = `
    .nav-link.active {
        color: var(--primary-color);
        font-weight: 500;
    }
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(navStyle);

