document.addEventListener('DOMContentLoaded', () => {
  // === NAVBAR SCROLL EFFECT ===
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
      scrollTopBtn.classList.add('visible');
    } else {
      navbar.classList.remove('scrolled');
      scrollTopBtn.classList.remove('visible');
    }
  });

  // Scroll to Top
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // === MENU MOBILE ===
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const navItems = navLinks.querySelectorAll('a');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });

  // === STATS COUNTER ANIMATION ===
  const statsSection = document.getElementById('stats');
  const statNumbers = document.querySelectorAll('.stat-number');
  let started = false;

  function startCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const stepTime = Math.abs(Math.floor(duration / target));
    let current = 0;

    const timer = setInterval(() => {
      current += Math.ceil(target / 50); // Incremento baseado no alvo
      if (current >= target) {
        el.innerText = target;
        clearInterval(timer);
      } else {
        el.innerText = current;
      }
    }, stepTime);
  }

  // Intersection Observer para os stats
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !started) {
      statNumbers.forEach(num => startCounter(num));
      started = true;
    }
  }, { threshold: 0.5 });

  if(statsSection) {
    observer.observe(statsSection);
  }

  // === PORTFOLIO FILTER ===
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remover active de todos
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active no clicado
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // === LIGHTBOX ===
  const lightboxBtns = document.querySelectorAll('.lightbox-btn');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentImageIndex = 0;
  // Pegar apenas os itens visíveis para a navegação do lightbox
  const getVisibleItems = () => Array.from(portfolioItems).filter(item => item.style.display !== 'none');

  lightboxBtns.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); // Evitar duplo clique se a área toda for clicável
      
      const imgPath = btn.getAttribute('data-img');
      const title = btn.getAttribute('data-title');
      const desc = btn.getAttribute('data-desc');
      
      // Encontrar o índice atual nos itens visíveis
      const visibleItems = getVisibleItems();
      const parentItem = btn.closest('.portfolio-item');
      currentImageIndex = visibleItems.indexOf(parentItem);

      openLightbox(imgPath, title, desc);
    });
  });

  function openLightbox(img, title, desc) {
    lightboxImg.src = img;
    lightboxTitle.innerText = title;
    lightboxDesc.innerText = desc;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Previne rolagem
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  function navigateLightbox(direction) {
    const visibleItems = getVisibleItems();
    if(visibleItems.length === 0) return;

    if (direction === 'next') {
      currentImageIndex = (currentImageIndex + 1) % visibleItems.length;
    } else {
      currentImageIndex = (currentImageIndex - 1 + visibleItems.length) % visibleItems.length;
    }

    const nextBtn = visibleItems[currentImageIndex].querySelector('.lightbox-btn');
    lightboxImg.src = nextBtn.getAttribute('data-img');
    lightboxTitle.innerText = nextBtn.getAttribute('data-title');
    lightboxDesc.innerText = nextBtn.getAttribute('data-desc');
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', () => navigateLightbox('next'));
  lightboxPrev.addEventListener('click', () => navigateLightbox('prev'));

  // Fechar ao clicar fora
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
      closeLightbox();
    }
  });

  // Navegação por teclado
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') navigateLightbox('next');
    if (e.key === 'ArrowLeft') navigateLightbox('prev');
  });

  // === DEPOIMENTOS SLIDER ===
  const tSlider = document.getElementById('testimonials-slider');
  const tPrev = document.getElementById('t-prev');
  const tNext = document.getElementById('t-next');
  const tDotsContainer = document.getElementById('t-dots');
  const tCards = document.querySelectorAll('.testimonial-card');
  
  let currentSlide = 0;
  const totalSlides = tCards.length;

  // Criar dots
  tCards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('t-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    tDotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.t-dot');

  function updateSlider() {
    tSlider.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentSlide);
    });
  }

  function goToSlide(n) {
    currentSlide = n;
    updateSlider();
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
  }

  tNext.addEventListener('click', nextSlide);
  tPrev.addEventListener('click', prevSlide);

  // Auto play slider
  setInterval(nextSlide, 6000);

  // === FORM SUBMIT SIMULATION ===
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const btn = document.getElementById('submit-btn');
      const originalText = btn.innerText;
      
      btn.innerText = 'Enviando...';
      btn.disabled = true;

      // Simulação de envio
      setTimeout(() => {
        btn.innerText = originalText;
        btn.disabled = false;
        contactForm.reset();
        
        formFeedback.innerText = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
        formFeedback.className = 'form-feedback success';
        
        setTimeout(() => {
          formFeedback.style.display = 'none';
        }, 5000);
      }, 1500);
    });
  }

  // Newsletter form
  const newsletterForm = document.getElementById('newsletter-form');
  if(newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletter-email');
      if(input.value) {
        input.value = '';
        alert('Obrigado por se inscrever na nossa newsletter!');
      }
    });
  }
});
