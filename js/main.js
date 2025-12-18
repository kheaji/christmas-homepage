// ========================================
// 전역 변수
// ========================================
let isMenuOpen = false;

// ========================================
// DOM 로드 완료 후 초기화
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initSnowEffect();
    initScrollAnimations();
    initSmoothScroll();
    initFormValidation();
    initButtonEffects();
    initHeroAnimations();
});

// ========================================
// 네비게이션 기능
// ========================================
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // 햄버거 메뉴 토글
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            isMenuOpen = !isMenuOpen;
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // 애니메이션 효과
            const spans = navToggle.querySelectorAll('span');
            if (isMenuOpen) {
                spans[0].style.transform = 'rotate(45deg) translateY(10px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // 메뉴 링크 클릭 시 메뉴 닫기
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                isMenuOpen = false;
                
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
    
    // 스크롤 시 네비게이션 스타일 변경
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(10, 22, 18, 0.98)';
            navbar.style.boxShadow = '0 5px 30px rgba(255, 20, 147, 0.2)';
        } else {
            navbar.style.background = 'rgba(10, 22, 18, 0.95)';
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
}

// ========================================
// 눈 내리는 효과
// ========================================
function initSnowEffect() {
    const snowContainer = document.getElementById('snowContainer');
    const snowflakes = ['❄️', '❅', '❆', '✻', '✼', '❉'];
    const numberOfSnowflakes = 50;
    
    // 눈송이 생성
    for (let i = 0; i < numberOfSnowflakes; i++) {
        createSnowflake();
    }
    
    function createSnowflake() {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
        
        // 랜덤 위치와 애니메이션 설정
        const startPositionX = Math.random() * window.innerWidth;
        const duration = Math.random() * 10 + 10; // 10-20초
        const delay = Math.random() * 5; // 0-5초 지연
        const size = Math.random() * 0.5 + 0.8; // 0.8-1.3em
        
        snowflake.style.left = startPositionX + 'px';
        snowflake.style.animationDuration = duration + 's';
        snowflake.style.animationDelay = delay + 's';
        snowflake.style.fontSize = size + 'em';
        snowflake.style.opacity = Math.random() * 0.6 + 0.4;
        
        snowContainer.appendChild(snowflake);
        
        // 눈송이가 바닥에 도달하면 재생성
        setTimeout(() => {
            snowflake.remove();
            createSnowflake();
        }, (duration + delay) * 1000);
    }
}

// ========================================
// 스크롤 애니메이션
// ========================================
function initScrollAnimations() {
    // Intersection Observer 설정
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 애니메이션할 요소들 선택
    const animatedElements = document.querySelectorAll(
        '.about-card, .magic-card, .gift-item, .section-title, .section-label'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
}

// ========================================
// 부드러운 스크롤
// ========================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // 네비게이션 높이만큼 오프셋
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// 폼 검증 및 제출
// ========================================
function initFormValidation() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // 간단한 검증
            if (!name || !email || !message) {
                showNotification('모든 필드를 입력해주세요.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('올바른 이메일 주소를 입력해주세요.', 'error');
                return;
            }
            
            // 성공 메시지
            showNotification('메시지가 성공적으로 전송되었습니다! 🎄', 'success');
            form.reset();
        });
    }
}

// 이메일 검증 함수
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// 알림 표시 함수
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1.5rem 2rem;
        background: ${type === 'success' ? 'linear-gradient(135deg, #00684A, #FF1493)' : 'linear-gradient(135deg, #FF006E, #8B0000)'};
        color: white;
        border-radius: 15px;
        font-weight: 600;
        box-shadow: 0 10px 30px rgba(255, 20, 147, 0.4);
        z-index: 10000;
        animation: slideIn 0.5s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// ========================================
// 버튼 효과
// ========================================
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn, .gift-btn, .card-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // 리플 효과
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Explore 버튼 클릭
    const exploreBtn = document.getElementById('exploreBtn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Watch 버튼 클릭
    const watchBtn = document.getElementById('watchBtn');
    if (watchBtn) {
        watchBtn.addEventListener('click', () => {
            showNotification('크리스마스 영상이 준비 중입니다! 🎬', 'success');
        });
    }
}

// ========================================
// 히어로 섹션 애니메이션
// ========================================
function initHeroAnimations() {
    // 타이틀 글자 애니메이션
    const titleWords = document.querySelectorAll('.title-word');
    
    titleWords.forEach((word, index) => {
        word.style.animationDelay = `${index * 0.2}s`;
    });
    
    // 장식품 애니메이션
    const ornaments = document.querySelectorAll('.ornament');
    
    ornaments.forEach((ornament, index) => {
        ornament.style.animationDelay = `${index * 0.3}s`;
    });
    
    // 마우스 이동에 따른 패럴랙스 효과
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const shapes = document.querySelectorAll('.shape');
            const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
            const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
            
            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 0.5;
                shape.style.transform = `translate(${moveX * speed}px, ${moveY * speed}px)`;
            });
        });
    }
}

// ========================================
// CSS 애니메이션 추가
// ========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// 성능 최적화 - 디바운스
// ========================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 윈도우 리사이즈 처리
const handleResize = debounce(() => {
    // 필요한 리사이즈 로직
    console.log('Window resized');
}, 250);

window.addEventListener('resize', handleResize);

// ========================================
// 페이지 로드 완료 후 추가 애니메이션
// ========================================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    // 스크롤 진행 표시기 (선택사항)
    createScrollProgress();
});

function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #00684A, #FF1493, #000000);
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ========================================
// 콘솔 크리스마스 메시지
// ========================================
console.log('%c🎄 Merry Christmas! 🎄', 'color: #FF1493; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px #00684A;');
console.log('%cMade with ❤️ and ✨', 'color: #000000; font-size: 16px; font-weight: bold;');
