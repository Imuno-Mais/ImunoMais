document.addEventListener('DOMContentLoaded', () => {

  // UI GERAL
  

  // Evita que o navegador restaure a posição de rolagem ao dar reload
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);

  // Transição do header ao fazer scroll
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
    
    // Mostra botão de voltar ao topo
    if (backTopBtn) {
      backTopBtn.classList.toggle('show', window.scrollY > 500);
    }
  }
  
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Controle do menu mobile
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileClose');

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => mobileNav.classList.add('open'));
  }
  
  if (mobileClose && mobileNav) {
    mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
  }
  
  // Fecha o menu ao clicar em um link
  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileNav.classList.remove('open'));
    });
  }

  // Scroll suave para o topo
  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

 // Efeito cascata (stagger) automático para listas, timelines e grids interativos
  const staggerContainers = document.querySelectorAll(
    '#como-funciona .timeline, .study-content .timeline, .barrier-shelf, .cell-cards, .prop-grid, .study-content > section > ul, .study-content > section > ol'
  );
  staggerContainers.forEach(container => {
    container.classList.add('reveal', 'stagger-children');
    Array.from(container.children).forEach((child, idx) => {
      if (!child.style.getPropertyValue('--i')) {
        child.style.setProperty('--i', idx);
      }
    });
  });

  // Limpa transition-delay dos filhos de .stagger após revelar para não atrasar hovers futuros
  document.querySelectorAll('.stagger').forEach(group => {
    Array.from(group.children).forEach((child, idx) => {
      if (!child.style.getPropertyValue('--i')) {
        child.style.setProperty('--i', idx);
      }
    });
  });

  // Animação de fade in via IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal, .reveal-scale');
  if (revealEls.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add('is-visible');
          if (el.classList.contains('stagger-children')) {
            const delayTotal = Math.min(el.children.length * 85 + 650, 1400);
            setTimeout(() => el.classList.add('stagger-done'), delayTotal);
          }
          if (el.parentElement && el.parentElement.classList.contains('stagger')) {
            setTimeout(() => { el.style.transitionDelay = '0ms'; }, 850);
          }
          revealObserver.unobserve(el);
        }
      });
    }, { 
      rootMargin: '50px 0px -20px 0px', 
      threshold: 0.04
    });
    
    revealEls.forEach(el => revealObserver.observe(el));
  }

  // Progresso das barras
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

  // Contadores animados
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

  // Efeito ripple custom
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

  // Background estético no Hero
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

  // Tilt nos cards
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

  

  // INTERAÇÕES DOS COMPONENTES
  
  // Filtro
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

  // Accordion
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

    window.addEventListener('resize', () => {
      document.querySelectorAll('.accordion-item.open .accordion-body').forEach(body => {
        body.style.maxHeight = body.scrollHeight + 'px';
      });
    }, { passive: true });
  }

  // Estante vertical de Barreiras (dropdowns/acordeões interativos — Módulo 01)
  const barrierItems = document.querySelectorAll('.barrier-acc-item');
  if (barrierItems.length > 0) {
    barrierItems.forEach(item => {
      const head = item.querySelector('.barrier-acc-head');
      const hint = item.querySelector('.barrier-acc-hint');
      if (!head) return;

      head.addEventListener('click', () => {
        const isOpen = item.classList.toggle('is-open');
        head.setAttribute('aria-expanded', String(isOpen));
        if (hint) {
          hint.textContent = isOpen ? 'Recolher' : 'Clique para explorar';
        }
      });
    });
  }

  // Cards interativos 2x2 das quatro propriedades fundamentais (Módulo 02)
  const propCards = document.querySelectorAll('.prop-card');
  if (propCards.length > 0) {
    propCards.forEach(card => {
      const trigger = card.querySelector('.prop-card-trigger');
      const hint = card.querySelector('.prop-card-hint');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const isOpen = card.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
        if (hint) {
          hint.textContent = isOpen ? 'Ocultar' : 'Clique para ver';
        }
      });
    });
  }

  // Abas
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

  // Flashcards (Flip)
  const flashcards = document.querySelectorAll('.flashcard');
  if (flashcards.length > 0) {
    flashcards.forEach(card => {
      card.addEventListener('click', () => card.classList.toggle('flipped'));
    });
  }

  // Quiz em formato de Cards Interativos (passa para a próxima pergunta ao responder)
  const allQuizCards = Array.from(document.querySelectorAll('.quiz-card')).filter(
    card => card.querySelectorAll('.quiz-opt').length > 0
  );

  if (allQuizCards.length > 0) {
    const parentContainer = allQuizCards[0].parentElement;
    const deck = document.createElement('div');
    deck.className = 'quiz-deck';

    const header = document.createElement('div');
    header.className = 'quiz-deck-header';
    header.innerHTML = `
      <div class="quiz-deck-meta">
        <span class="quiz-step-badge" id="quizStepBadge">Pergunta 1 de ${allQuizCards.length}</span>
        <div class="quiz-dots" id="quizDots"></div>
      </div>
      <div class="quiz-deck-progress">
        <div class="quiz-deck-progress-bar" id="quizDeckBar"></div>
      </div>
    `;

    const stageEl = document.createElement('div');
    stageEl.className = 'quiz-deck-stage';

    const footer = document.createElement('div');
    footer.className = 'quiz-deck-footer';
    footer.innerHTML = `
      <button type="button" class="btn btn-ghost quiz-nav-btn" id="quizPrevBtn">&larr; Anterior</button>
      <span class="quiz-feedback-msg" id="quizFeedbackMsg">Selecione uma alternativa para avançar</span>
      <button type="button" class="btn btn-primary quiz-nav-btn" id="quizNextBtn">Próxima pergunta &rarr;</button>
    `;

    const summaryCard = document.createElement('div');
    summaryCard.className = 'quiz-summary-card';
    summaryCard.style.display = 'none';
    summaryCard.innerHTML = `
      <span class="quiz-step-badge">Revisão concluída</span>
      <h4 style="margin-top:12px; font-size:22px;">Você completou todas as perguntas!</h4>
      <p id="quizScoreText" style="margin-top:8px;"></p>
      <button type="button" class="btn btn-primary" id="quizRestartBtn" style="margin-top:18px;">Refazer perguntas</button>
    `;

    parentContainer.insertBefore(deck, allQuizCards[0]);
    deck.appendChild(header);
    deck.appendChild(stageEl);
    allQuizCards.forEach(card => stageEl.appendChild(card));
    stageEl.appendChild(summaryCard);
    deck.appendChild(footer);

    const dotsContainer = header.querySelector('#quizDots');
    const stepBadge = header.querySelector('#quizStepBadge');
    const progressBar = header.querySelector('#quizDeckBar');
    const prevBtn = footer.querySelector('#quizPrevBtn');
    const nextBtn = footer.querySelector('#quizNextBtn');
    const feedbackMsg = footer.querySelector('#quizFeedbackMsg');
    const scoreText = summaryCard.querySelector('#quizScoreText');
    const restartBtn = summaryCard.querySelector('#quizRestartBtn');

    let currentIdx = 0;
    let autoAdvanceTimer = null;
    const answeredState = new Array(allQuizCards.length).fill(null);

    allQuizCards.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'quiz-dot';
      dot.textContent = idx + 1;
      dot.addEventListener('click', () => {
        if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
        showQuestion(idx);
      });
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.querySelectorAll('.quiz-dot'));

    function showQuestion(index) {
      summaryCard.style.display = 'none';
      footer.style.display = 'flex';
      currentIdx = index;

      allQuizCards.forEach((card, i) => {
        card.classList.toggle('is-active', i === currentIdx);
      });

      dots.forEach((d, i) => {
        d.classList.toggle('active', i === currentIdx);
        d.classList.toggle('done-correct', answeredState[i] === true);
        d.classList.toggle('done-wrong', answeredState[i] === false);
      });

      stepBadge.textContent = `Pergunta ${currentIdx + 1} de ${allQuizCards.length}`;
      progressBar.style.width = `${((currentIdx + 1) / allQuizCards.length) * 100}%`;

      prevBtn.disabled = currentIdx === 0;
      nextBtn.textContent = currentIdx === allQuizCards.length - 1 ? 'Finalizar →' : 'Próxima pergunta →';

      if (answeredState[currentIdx] === true) {
        feedbackMsg.textContent = 'Resposta correta!';
        feedbackMsg.className = 'quiz-feedback-msg is-correct';
      } else if (answeredState[currentIdx] === false) {
        feedbackMsg.textContent = 'Alternativa incorreta. Tente outra ou avance.';
        feedbackMsg.className = 'quiz-feedback-msg is-wrong';
      } else {
        feedbackMsg.textContent = 'Selecione uma alternativa para avançar';
        feedbackMsg.className = 'quiz-feedback-msg';
      }
    }

    function showSummary() {
      allQuizCards.forEach(card => card.classList.remove('is-active'));
      footer.style.display = 'none';
      summaryCard.style.display = 'block';
      const correctCount = answeredState.filter(v => v === true).length;
      scoreText.textContent = `Você acertou ${correctCount} de ${allQuizCards.length} perguntas.`;
      progressBar.style.width = '100%';
      stepBadge.textContent = `Concluído (${allQuizCards.length}/${allQuizCards.length})`;
    }

    allQuizCards.forEach((card, idx) => {
      const opts = card.querySelectorAll('.quiz-opt');

      opts.forEach(opt => {
        opt.addEventListener('click', () => {
          if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
          opts.forEach(o => o.classList.remove('correct', 'wrong'));

          const isCorrect = opt.dataset.correct === 'true';
          if (isCorrect) {
            opt.classList.add('correct');
            answeredState[idx] = true;
            feedbackMsg.textContent = 'Resposta correta! Avançando...';
            feedbackMsg.className = 'quiz-feedback-msg is-correct';
          } else {
            opt.classList.add('wrong');
            answeredState[idx] = false;
            feedbackMsg.textContent = 'Quase! Avançando para a próxima...';
            feedbackMsg.className = 'quiz-feedback-msg is-wrong';
          }

          dots[idx].classList.toggle('done-correct', isCorrect);
          dots[idx].classList.toggle('done-wrong', !isCorrect);

          autoAdvanceTimer = setTimeout(() => {
            if (currentIdx < allQuizCards.length - 1) {
              showQuestion(currentIdx + 1);
            } else {
              showSummary();
            }
          }, 950);
        });
      });
    });

    prevBtn.addEventListener('click', () => {
      if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
      if (currentIdx > 0) showQuestion(currentIdx - 1);
    });

    nextBtn.addEventListener('click', () => {
      if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
      if (currentIdx < allQuizCards.length - 1) {
        showQuestion(currentIdx + 1);
      } else {
        showSummary();
      }
    });

    restartBtn.addEventListener('click', () => {
      answeredState.fill(null);
      allQuizCards.forEach(card => {
        card.querySelectorAll('.quiz-opt').forEach(o => o.classList.remove('correct', 'wrong'));
      });
      dots.forEach(d => d.classList.remove('done-correct', 'done-wrong'));
      showQuestion(0);
    });

    showQuestion(0);
  }

  // Sidebar: Highlighting via scroll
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