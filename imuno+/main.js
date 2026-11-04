document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // COMPORTAMENTOS GLOBAIS
  // =========================================================================

  // ---- Forçar a página a iniciar no topo ao recarregar ----
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);

  // ---- Nav: estado ao rolar ----
  const nav = document.getElementById('nav');
  const backTopBtn = document.getElementById('backTop');

  function onScroll() {
    if (nav) {
      if (window.scrollY > 30) {
        nav.classList.add('scrolled');
      } else if (nav.dataset.forceScrolled !== 'true') {
        nav.classList.remove('scrolled');
      }
    }
    
    if (backTopBtn) {
      backTopBtn.classList.toggle('show', window.scrollY > 500);
    }
  }
  
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Menu mobile ----
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileClose');

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => mobileNav.classList.add('open'));
  }
  
  if (mobileClose && mobileNav) {
    mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
  }
  
  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileNav.classList.remove('open'));
    });
  }

  // ---- Voltar ao topo ----
  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Revelar ao rolar ----
  const revealEls = document.querySelectorAll('.reveal, .reveal-scale');
  if (revealEls.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    
    revealEls.forEach(el => revealObserver.observe(el));
  }

  // ---- Barras de progresso animadas ----
  const progressBars = document.querySelectorAll('.progress-bar');
  if (progressBars.length > 0) {
    const progressObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target.dataset.progress || 0;
          entry.target.style.width = target + '%';
          progressObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    
    progressBars.forEach(bar => progressObserver.observe(bar));
  }

  // ---- Contadores numéricos ----
  const counters = document.querySelectorAll('.counter');
  if (counters.length > 0) {
    function animateCounter(el) {
      const target = parseInt(el.dataset.target, 10) || 0;
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const start = performance.now();
      
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }
      
      requestAnimationFrame(step);
    }
    
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    
    counters.forEach(c => counterObserver.observe(c));
  }

  // ---- Efeito ripple nos botões ----
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const span = document.createElement('span');
      const size = Math.max(rect.width, rect.height) * 1.6;
      
      span.className = 'rip';
      span.style.width = span.style.height = size + 'px';
      span.style.left = (e.clientX - rect.left - size / 2) + 'px';
      span.style.top = (e.clientY - rect.top - size / 2) + 'px';
      
      this.appendChild(span);
      setTimeout(() => span.remove(), 650);
    });
  });

  // ---- Partículas flutuantes no hero (decorativas) ----
  const stage = document.querySelector('.hero-stage');
  if (stage) {
    for (let i = 0; i < 14; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.top = Math.random() * 100 + '%';
      p.style.left = Math.random() * 100 + '%';
      p.style.animation = `floaty ${5 + Math.random() * 5}s ease-in-out infinite`;
      p.style.animationDelay = (Math.random() * 4) + 's';
      stage.appendChild(p);
    }
  }

  // ---- Tilt 3D leve nos cards de módulo ----
  document.querySelectorAll('.mcard').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${y * -6}deg) rotateY(${x * 6}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // =========================================================================
  // COMPORTAMENTOS ESPECÍFICOS DE PÁGINAS
  // =========================================================================

  // ---- Filtro de categorias (conteudos.html) ----
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('#grid .mcard');
  
  if (filterBtns.length > 0 && cards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const f = btn.dataset.filter;
        cards.forEach(c => {
          const show = f === 'all' || c.dataset.cat === f;
          c.style.display = show ? '' : 'none';
        });
      });
    });
  }

  // ---- Acordeões ----
  const accordions = document.querySelectorAll('.accordion-item');
  if (accordions.length > 0) {
    accordions.forEach(item => {
      const head = item.querySelector('.accordion-head');
      const body = item.querySelector('.accordion-body');
      
      if (item.classList.contains('open')) {
        body.style.maxHeight = body.scrollHeight + 'px';
      }
      
      head.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        
        item.parentElement.querySelectorAll('.accordion-item').forEach(i => {
          i.classList.remove('open');
          i.querySelector('.accordion-body').style.maxHeight = null;
        });
        
        if (!isOpen) {
          item.classList.add('open');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      });
    });
  }

  // ---- Tabs ----
  const tabs = document.querySelectorAll('.tabs');
  if (tabs.length > 0) {
    tabs.forEach(tabGroup => {
      const btns = tabGroup.querySelectorAll('.tab-btn');
      
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          btns.forEach(b => b.classList.remove('active'));
          tabGroup.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
          
          btn.classList.add('active');
          tabGroup.querySelector(`.tab-panel[data-panel="${btn.dataset.tab}"]`).classList.add('active');
        });
      });
    });
  }

  // ---- Flashcards ----
  const flashcards = document.querySelectorAll('.flashcard');
  if (flashcards.length > 0) {
    flashcards.forEach(card => {
      card.addEventListener('click', () => card.classList.toggle('flipped'));
    });
  }

  // ---- Quiz ----
  const quizCards = document.querySelectorAll('.quiz-card');
  if (quizCards.length > 0) {
    quizCards.forEach(card => {
      const opts = card.querySelectorAll('.quiz-opt');
      
      opts.forEach(opt => {
        opt.addEventListener('click', () => {
          opts.forEach(o => o.classList.remove('correct', 'wrong'));
          
          if (opt.dataset.correct === 'true') {
            opt.classList.add('correct');
          } else {
            opt.classList.add('wrong');
          }
        });
      });
    });
  }

  // ---- Sidebar scroll-spy ----
  const sections = document.querySelectorAll('.study-content section[id]');
  const sideLinks = document.querySelectorAll('.side-link');
  
  if (sections.length > 0 && sideLinks.length > 0) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          sideLinks.forEach(l => l.classList.remove('active'));
          const active = document.querySelector(`.side-link[href="#${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    }, { rootMargin: '-10% 0px -40% 0px' });
    
    sections.forEach(s => spy.observe(s));

    sideLinks.forEach(link => {
      link.addEventListener('click', function() {
        sideLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
      });
    });
  }
});