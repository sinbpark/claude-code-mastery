/**
 * 개발자 이력서 - JavaScript 로직
 */

document.addEventListener('DOMContentLoaded', () => {
  // 다크모드 토글
  initDarkMode();

  // 모바일 메뉴
  initMobileMenu();

  // 스무스 스크롤
  initSmoothScroll();

  // 연락처 폼
  initContactForm();

  // 스크롤 애니메이션
  initScrollAnimation();
});

/**
 * 다크모드 초기화 및 토글
 */
function initDarkMode() {
  const darkModeToggle = document.getElementById('darkModeToggle');
  const html = document.documentElement;

  // localStorage에서 다크모드 설정 불러오기
  const savedDarkMode = localStorage.getItem('darkMode');

  // 시스템 다크모드 감지
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // 초기 다크모드 설정
  if (savedDarkMode === 'true' || (savedDarkMode === null && prefersDark)) {
    html.classList.add('dark');
  }

  // 토글 버튼 클릭 이벤트
  darkModeToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    localStorage.setItem('darkMode', html.classList.contains('dark'));
  });

  // 시스템 다크모드 변경 감지
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (localStorage.getItem('darkMode') === null) {
      if (e.matches) {
        html.classList.add('dark');
      } else {
        html.classList.remove('dark');
      }
    }
  });
}

/**
 * 모바일 햄버거 메뉴
 */
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuLinks = mobileMenu.querySelectorAll('a');

  // 메뉴 버튼 클릭
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('open');
  });

  // 메뉴 링크 클릭 시 메뉴 닫기
  mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      mobileMenu.classList.remove('open');
    });
  });

  // 화면 크기 변경 시 메뉴 닫기
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      mobileMenu.classList.add('hidden');
      mobileMenu.classList.remove('open');
    }
  });
}

/**
 * 스무스 스크롤 (네비게이션)
 */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

      // # 만 있는 경우 무시
      if (href === '#') return;

      e.preventDefault();

      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        const headerOffset = 80; // 헤더 높이
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * 연락처 폼 처리
 */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    // 간단한 유효성 검사
    if (!name || !email || !message) {
      alert('모든 필드를 입력해주세요.');
      return;
    }

    // 이메일 형식 검사
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('올바른 이메일 형식을 입력해주세요.');
      return;
    }

    // 폼 데이터 처리 (실제 구현시 서버로 전송)
    console.log('폼 데이터:', { name, email, message });

    // 성공 메시지
    alert('메시지가 전송되었습니다! 감사합니다.');
    contactForm.reset();
  });
}

/**
 * 스크롤 애니메이션 (Intersection Observer)
 */
function initScrollAnimation() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-slide-up');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // 관찰할 요소들 선택
  const sections = document.querySelectorAll('section > .container');
  sections.forEach(section => {
    section.style.opacity = '0';
    observer.observe(section);
  });
}

/**
 * 활성 네비게이션 링크 표시 (스크롤 기반)
 */
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (window.pageYOffset >= sectionTop - 100) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-primary');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-primary');
      }
    });
  });
}
