// =======================================================
// ARTE TRANSPORTES - JAVASCRIPT COMPLETO
// Animações, interações e funcionalidades
// Otimizado para performance e mobile
// =======================================================

"use strict"; // Modo estrito para melhor performance e segurança

// Configurações principais
const CONFIG = {
  whatsappNumber: "553832208759",
  whatsappMessage: "Olá! Quero comprar uma passagem com a Arte Transportes.",
  cities: [
    {
      name: "Belo Horizonte",
      state: "MG",
      description:
        "Capital mineira, ponto de partida e chegada de diversas rotas da Arte Transportes.",
    },
    {
      name: "Salvador",
      state: "BA",
      description:
        "A cidade do axé e do mar, destino turístico e rota importante para nossos passageiros.",
    },
    {
      name: "São Paulo",
      state: "SP",
      description:
        "O coração financeiro do Brasil, com viagens diárias e confortáveis.",
    },
    {
      name: "Ribeirão Preto",
      state: "SP",
      description: "Um dos polos de desenvolvimento do interior paulista.",
    },
    {
      name: "Campinas",
      state: "SP",
      description:
        "Cidade universitária e tecnológica com alto fluxo de passageiros.",
    },
    {
      name: "Jundiaí",
      state: "SP",
      description:
        "Região estratégica próxima à capital, com excelente estrutura rodoviária.",
    },
    {
      name: "Feira de Santana",
      state: "BA",
      description:
        "Segundo maior centro urbano da Bahia, com grande demanda de transporte.",
    },
    {
      name: "Guanambi",
      state: "BA",
      description:
        "Cidade acolhedora e ponto importante nas rotas interestaduais.",
    },
    {
      name: "Brumado",
      state: "BA",
      description: "Terra da mineração e do desenvolvimento regional.",
    },
  ],
};

// =======================================================
// INICIALIZAÇÃO
// =======================================================

// Inicialização quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", function () {
  init();
});

/**
 * Função principal de inicialização
 * Configura todos os componentes e funcionalidades do site
 */
function init() {
  try {
    setupWhatsAppLinks();
    setupNavigation();
    setupScrollAnimations();
    renderCities();
    setupHeaderScroll();
    setupMobileMenu();
    setupIdentidadeCarousel();
    setupFAQAccordion();
    setupVantagensCarousel();

    // Aguardar um pouco para garantir que o DOM está totalmente carregado
    setTimeout(() => {
      verificarEpocaFestiva();
    }, 100);
  } catch (error) {
    console.error("Erro na inicialização:", error);
  }
}

// =======================================================
// CONFIGURAÇÕES WHATSAPP
// =======================================================

/**
 * Configura todos os links do WhatsApp no site
 * Adiciona o número e mensagem padrão
 */
function setupWhatsAppLinks() {
  const whatsappUrl = `https://wa.me/${
    CONFIG.whatsappNumber
  }?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;

  const whatsappButtons = [
    document.getElementById("cta-whatsapp"),
    document.getElementById("cta-whatsapp-contato"),
    document.getElementById("fab-whatsapp"),
  ];

  whatsappButtons.forEach((button) => {
    if (button) {
      button.href = whatsappUrl;
      button.target = "_blank";
      button.rel = "noopener noreferrer"; // Segurança adicional
    }
  });
}

// Configurar navegação suave
function setupNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const headerHeight = document.querySelector(".header").offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// Configurar animações de scroll
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in-up");
      }
    });
  }, observerOptions);

  // Observar elementos com data-animate
  const animatedElements = document.querySelectorAll("[data-animate]");
  animatedElements.forEach((el) => {
    observer.observe(el);
  });
}

// Renderizar cidades dinamicamente
function renderCities() {
  const container = document.getElementById("cidades-container");
  if (!container) return;

  // Mapeamento das imagens das cidades - ADICIONE AS IMAGENS AQUI
  const cityImages = {
    "Belo Horizonte": "bh.jpeg",
    Salvador: "salvador.jpeg",
    "São Paulo": "sp.jpeg",
    "Ribeirão Preto": "ribp.png",
    Campinas: "campinas.jpeg",
    Jundiaí: "jundiai.jpeg",
    "Feira de Santana": "feiradesantana.jpeg",
    Guanambi: "gbi.jpeg",
    Brumado: "brumado.jpeg",
  };

  const citiesHTML = CONFIG.cities
    .map(
      (city, index) => `
        <div class="cidade-card" data-animate="fade-up" data-delay="${
          index * 0.1
        }">
            <!-- IMAGEM DA CIDADE - ADICIONE AQUI: ${
              cityImages[city.name] || "placeholder"
            } -->
            <div class="cidade-img" style="background-image: url('${
              cityImages[city.name] || ""
            }'); background-size: cover; background-position: center;">
                <!-- Espaço reservado para imagem da cidade ${city.name} -->
            </div>
            <div class="cidade-info">
                <h3>${city.name} (${city.state})</h3>
                <p>${city.description}</p>
                <a href="https://wa.me/${
                  CONFIG.whatsappNumber
                }?text=${encodeURIComponent(
        `Olá! Quero consultar passagens para ${city.name} (${city.state}) com a Arte Transportes.`
      )}" 
                   class="cidade-whatsapp-btn" 
                   target="_blank" 
                   rel="noopener">
                    <span>Consultar Passagem</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.477 2 2 6.477 2 12C2 14.156 2.673 16.168 3.84 17.828L2.5 22.5L7.266 21.228C8.847 21.758 10.493 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM17.435 15.158C17.218 15.655 16.1 16.168 15.54 16.347C14.98 16.527 14.42 16.527 13.86 16.347C13.299 16.168 12.016 15.772 10.51 14.606C9.278 13.67 8.441 12.428 8.163 11.95C7.886 11.472 7.629 10.835 7.629 10.298C7.629 9.761 7.788 9.382 7.947 9.176C8.086 9.006 8.354 8.718 8.572 8.468C8.789 8.217 9.057 8.18 9.227 8.143C9.397 8.106 9.615 8.106 9.785 8.106C9.954 8.106 10.169 8.106 10.354 8.423C10.54 8.74 10.879 9.613 10.954 9.792C11.029 9.971 11.029 10.151 10.954 10.33C10.879 10.51 10.804 10.584 10.635 10.771C10.465 10.95 10.316 11.129 10.166 11.335C10.016 11.541 9.875 11.685 9.755 11.83C9.635 11.974 9.53 12.086 9.68 12.23C9.83 12.374 11.75 15.222 14.542 16.485C15.352 16.853 15.897 16.792 16.204 16.755C16.481 16.718 17.394 16.4 17.579 16.183C17.765 15.967 17.765 15.795 17.728 15.688C17.691 15.581 17.579 15.397 17.435 15.158Z" fill="currentColor"/>
                    </svg>
                </a>
            </div>
        </div>
    `
    )
    .join("");

  container.innerHTML = citiesHTML;

  // Adicionar animação de hover aos cards
  const cityCards = container.querySelectorAll(".cidade-card");
  cityCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });
}

// Configurar header com scroll
function setupHeaderScroll() {
  const header = document.getElementById("header");
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    lastScrollY = currentScrollY;
  });
}

// Configurar menu mobile
function setupMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      nav.classList.toggle("active");
      this.classList.toggle("active");

      // Animar hamburger
      const spans = this.querySelectorAll("span");
      spans.forEach((span, index) => {
        if (this.classList.contains("active")) {
          if (index === 0)
            span.style.transform = "rotate(45deg) translate(5px, 5px)";
          if (index === 1) span.style.opacity = "0";
          if (index === 2)
            span.style.transform = "rotate(-45deg) translate(7px, -6px)";
        } else {
          span.style.transform = "none";
          span.style.opacity = "1";
        }
      });
    });

    // Fechar menu ao clicar em um link
    const navLinks = nav.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.classList.remove("active");

        // Resetar hamburger
        const spans = menuToggle.querySelectorAll("span");
        spans.forEach((span) => {
          span.style.transform = "none";
          span.style.opacity = "1";
        });
      });
    });
  }
}

// Efeito de parallax suave no hero
function setupParallax() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    hero.style.transform = `translateY(${rate}px)`;
  });
}

// Animações de entrada com delay
function animateOnScroll() {
  const elements = document.querySelectorAll("[data-animate]");

  elements.forEach((element) => {
    const delay = element.getAttribute("data-delay") || 0;
    const rect = element.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

    if (isVisible && !element.classList.contains("animated")) {
      setTimeout(() => {
        element.classList.add("fade-in-up", "animated");
      }, delay * 1000);
    }
  });
}

// =======================================================
// UTILITÁRIOS DE PERFORMANCE
// =======================================================

/**
 * Throttle: Limita a execução de uma função
 * Útil para eventos que disparam muitas vezes (scroll, resize)
 * @param {Function} func - Função a ser executada
 * @param {Number} wait - Tempo de espera em ms
 */
function throttle(func, wait) {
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

/**
 * Debounce: Aguarda o usuário parar de executar a ação
 * @param {Function} func - Função a ser executada
 * @param {Number} wait - Tempo de espera em ms
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Adicionar event listeners otimizados
window.addEventListener("scroll", throttle(animateOnScroll, 100), { passive: true });
window.addEventListener(
  "resize",
  debounce(() => {
    // Recalcular posições se necessário
  }, 250)
);

// Efeito de typing no título principal (opcional)
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

// Inicializar efeitos especiais quando a página carregar
window.addEventListener("load", () => {
  // Adicionar classe loaded para animações de entrada
  document.body.classList.add("loaded");

  // Efeito de contador nos números (se houver)
  const counters = document.querySelectorAll(".counter");
  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute("data-target"));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      counter.textContent = Math.floor(current);

      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      }
    }, 16);
  });
});

// Função para mostrar notificação (opcional)
function showNotification(message, type = "success") {
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${
          type === "success"
            ? "var(--azul-principal)"
            : "var(--vermelho-principal)"
        };
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;

  document.body.appendChild(notification);

  // Animar entrada
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  // Remover após 3 segundos
  setTimeout(() => {
    notification.style.transform = "translateX(100%)";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Função para lazy loading de imagens
function setupLazyLoading() {
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove("lazy");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

// Configurar tooltips para FABs
function setupTooltips() {
  const fabs = document.querySelectorAll(".fab");

  fabs.forEach((fab) => {
    const title = fab.getAttribute("title");
    if (title) {
      fab.addEventListener("mouseenter", function () {
        const tooltip = document.createElement("div");
        tooltip.className = "tooltip";
        tooltip.textContent = title;
        tooltip.style.cssText = `
                    position: absolute;
                    bottom: 100%;
                    left: 50%;
                    transform: translateX(-50%);
                    background: var(--cinza-escuro);
                    color: white;
                    padding: 0.5rem;
                    border-radius: 4px;
                    font-size: 0.8rem;
                    white-space: nowrap;
                    z-index: 1000;
                    margin-bottom: 5px;
                `;

        this.appendChild(tooltip);
      });

      fab.addEventListener("mouseleave", function () {
        const tooltip = this.querySelector(".tooltip");
        if (tooltip) {
          tooltip.remove();
        }
      });
    }
  });
}

// Inicializar funcionalidades adicionais
document.addEventListener("DOMContentLoaded", function () {
  setupLazyLoading();
  setupTooltips();
});

// Configurar carrossel da Identidade (Missão, Visão, Valores)
function setupIdentidadeCarousel() {
  const carousel = document.querySelector(".identidade-carrossel");
  if (!carousel) return;

  const slides = carousel.querySelectorAll(".carousel-slide");
  const indicators = carousel.querySelectorAll(".carousel-indicator");
  const prevBtn = carousel.querySelector(".carousel-nav-prev");
  const nextBtn = carousel.querySelector(".carousel-nav-next");

  if (!slides.length || !indicators.length || !prevBtn || !nextBtn) return;

  let currentSlide = 0;
  let autoSlideInterval;
  const slideDuration = 5000; // 5 segundos por slide

  // Função para mostrar slide específico
  function showSlide(index) {
    // Remover classes ativas
    slides.forEach((slide) => slide.classList.remove("active", "prev"));
    indicators.forEach((indicator) => indicator.classList.remove("active"));

    // Adicionar classe ativa ao slide atual
    slides[index].classList.add("active");
    indicators[index].classList.add("active");

    currentSlide = index;
  }

  // Função para próximo slide
  function nextSlide() {
    const nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex);
  }

  // Função para slide anterior
  function prevSlide() {
    const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prevIndex);
  }

  // Função para iniciar auto-slide
  function startAutoSlide() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(nextSlide, slideDuration);
  }

  // Função para parar auto-slide
  function stopAutoSlide() {
    clearInterval(autoSlideInterval);
  }

  // Event listeners para botões de navegação
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      stopAutoSlide();
      nextSlide();
      startAutoSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      stopAutoSlide();
      prevSlide();
      startAutoSlide();
    });
  }

  // Event listeners para indicadores
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      stopAutoSlide();
      showSlide(index);
      startAutoSlide();
    });
  });

  // Suporte para swipe em mobile
  let touchStartX = 0;
  let touchEndX = 0;

  const slidesWrapper = carousel.querySelector(".carousel-slides-wrapper");
  if (slidesWrapper) {
    slidesWrapper.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });

    slidesWrapper.addEventListener("touchend", (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    });
  }

  function handleSwipe() {
    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) {
      // Swipe left - próximo
      stopAutoSlide();
      nextSlide();
      startAutoSlide();
    }
    if (touchEndX > touchStartX + swipeThreshold) {
      // Swipe right - anterior
      stopAutoSlide();
      prevSlide();
      startAutoSlide();
    }
  }

  // Iniciar carrossel
  showSlide(0);
  startAutoSlide();

  // Parar auto-slide quando o usuário interage e reiniciar após um tempo
  carousel.addEventListener("mouseenter", stopAutoSlide);
  carousel.addEventListener("mouseleave", startAutoSlide);
}

// Configurar acordeon FAQ
function setupFAQAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", function () {
      const isActive = item.classList.contains("active");

      // Fechar todos os itens ativos
      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("active");
      });

      // Se o item clicado não estava ativo, abrir ele
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

// =======================================================
// CARROSSEL DE VANTAGENS - OTIMIZADO PARA MOBILE
// =======================================================

/**
 * Configura o carrossel de vantagens com suporte a touch e responsivo
 */
function setupVantagensCarousel() {
  const carouselWrapper = document.querySelector(".vantagens-carousel-wrapper");
  if (!carouselWrapper) return;

  const track = carouselWrapper.querySelector(".vantagens-track");
  const cards = track.querySelectorAll(".vantagem-card");
  const prevBtn = carouselWrapper.querySelector(".vantagens-nav-prev");
  const nextBtn = carouselWrapper.querySelector(".vantagens-nav-next");
  const carousel = carouselWrapper.querySelector(".vantagens-carousel");

  if (!track || !cards.length || !prevBtn || !nextBtn || !carousel) return;

  let currentIndex = 0;
  let cardWidth = 0;
  let cardsPerView = 1; // Padrão mobile first
  let gap = 0;

  /**
   * Calcula dimensões do carrossel baseado no tamanho da tela
   * Mobile First: começa com 1 card e aumenta progressivamente
   */
  function updateDimensions() {
    const firstCard = cards[0];
    if (firstCard) {
      const cardRect = firstCard.getBoundingClientRect();
      cardWidth = cardRect.width;
      gap = parseInt(getComputedStyle(track).gap) || 16;

      // Calcular quantos cards cabem na tela (Mobile First)
      if (window.innerWidth >= 1024) {
        cardsPerView = 3; // Desktop: 3 cards
      } else if (window.innerWidth >= 768) {
        cardsPerView = 2; // Tablet: 2 cards
      } else {
        cardsPerView = 1; // Mobile: 1 card
      }
    }
  }

  // Função para atualizar posição do carrossel
  function updateCarousel(instant = false) {
    updateDimensions();
    const translateX = -currentIndex * (cardWidth + gap);

    if (instant) {
      // Desabilitar transição temporariamente para movimento instantâneo
      track.style.transition = "none";
      track.style.transform = `translateX(${translateX}px)`;
      // Reabilitar transição após um pequeno delay
      setTimeout(() => {
        track.style.transition = "";
      }, 50);
    } else {
      track.style.transform = `translateX(${translateX}px)`;
    }
  }

  // Função para ir para o próximo (com looping infinito)
  function next() {
    updateDimensions();
    const maxIndex = Math.max(0, cards.length - cardsPerView);

    if (currentIndex >= maxIndex) {
      // Se estiver no último card, volta para o primeiro (looping)
      currentIndex = 0;
      updateCarousel(false);
    } else {
      currentIndex++;
      updateCarousel(false);
    }
  }

  // Função para ir para o anterior (com looping infinito)
  function prev() {
    updateDimensions();
    const maxIndex = Math.max(0, cards.length - cardsPerView);

    if (currentIndex <= 0) {
      // Se estiver no primeiro card, vai para o último (looping)
      currentIndex = maxIndex;
      updateCarousel(false);
    } else {
      currentIndex--;
      updateCarousel(false);
    }
  }

  // Event listeners
  if (nextBtn) {
    nextBtn.addEventListener("click", next);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", prev);
  }

  // Suporte para arrastar (swipe) em mobile
  let isDragging = false;
  let startPos = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;
  let animationID = 0;

  track.addEventListener("touchstart", (e) => {
    startPos = e.touches[0].clientX;
    isDragging = true;
    animationID = requestAnimationFrame(animation);
  });

  track.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    const currentPosition = e.touches[0].clientX;
    currentTranslate = prevTranslate + currentPosition - startPos;
  });

  track.addEventListener("touchend", () => {
    cancelAnimationFrame(animationID);
    isDragging = false;

    const movedBy = currentTranslate - prevTranslate;

    // Suporte a looping infinito no swipe
    if (movedBy < -50) {
      next();
    }

    if (movedBy > 50) {
      prev();
    }

    updateCarousel();
    currentTranslate = 0;
    prevTranslate = 0;
  });

  function animation() {
    if (isDragging) {
      track.style.transform = `translateX(${currentTranslate}px)`;
      requestAnimationFrame(animation);
    }
  }

  // Atualizar ao redimensionar a janela (com debounce para performance)
  let resizeTimeout;
  const handleResize = () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      updateDimensions();
      // Ajustar índice se necessário (com looping)
      const maxIndex = Math.max(0, cards.length - cardsPerView);
      if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
      }
      updateCarousel();
    }, 250);
  };

  window.addEventListener("resize", handleResize, { passive: true });

  // Inicializar
  updateDimensions();
  updateCarousel();
}

// =======================================================
// VERIFICAÇÃO DE ÉPOCAS FESTIVAS E TEMAS
// =======================================================

/**
 * Função para mostrar o vídeo do mascote
 */
function mostrarVideoMascote() {
  const mascoteImg = document.getElementById("mascote-img");
  const mascoteVideoNormal = document.getElementById("mascote-video-normal");
  const mascoteVideo = document.getElementById("mascote-video");

  if (!mascoteVideo) {
    console.error("Elemento do vídeo de Natal não encontrado", {
      mascoteVideo,
    });
    return;
  }

  console.log("Mostrando vídeo do mascote...");

  // Adicionar classe tema-natal primeiro
  document.body.classList.add("tema-natal");

  // Esconder imagem
  mascoteImg.style.display = "none";
  mascoteImg.style.visibility = "hidden";

  // Mostrar vídeo
  mascoteVideo.style.display = "block";
  mascoteVideo.style.visibility = "visible";
  mascoteVideo.style.opacity = "1";

  // Verificar se o source existe
  const source = mascoteVideo.querySelector("source");
  if (source) {
    console.log("Caminho do vídeo:", source.src);
  }

  // Carregar o vídeo
  mascoteVideo.load();

  // Função para reproduzir
  const playVideo = () => {
    console.log(
      "Tentando reproduzir vídeo, readyState:",
      mascoteVideo.readyState
    );
    mascoteVideo
      .play()
      .then(() => {
        console.log("✅ Vídeo reproduzindo com sucesso!");
      })
      .catch((e) => {
        console.warn("⚠️ Erro ao reproduzir vídeo:", e.message);
        // Tentar novamente após um delay maior
        setTimeout(() => {
          console.log("Tentando reproduzir novamente...");
          mascoteVideo.play().catch((err) => {
            console.error("❌ Segunda tentativa falhou:", err.message);
          });
        }, 2000);
      });
  };

  // Tentar reproduzir quando estiver pronto
  if (mascoteVideo.readyState >= 2) {
    console.log("Vídeo já está pronto, reproduzindo...");
    playVideo();
  } else {
    console.log("Aguardando vídeo carregar...");
    const eventListeners = [
      { event: "loadedmetadata", name: "metadados carregados" },
      { event: "canplay", name: "pode reproduzir" },
      { event: "loadeddata", name: "dados carregados" },
      { event: "canplaythrough", name: "pode reproduzir completamente" },
    ];

    eventListeners.forEach(({ event, name }) => {
      mascoteVideo.addEventListener(
        event,
        () => {
          console.log(`📹 ${name}`);
          playVideo();
        },
        { once: true }
      );
    });
  }

  // Forçar reprodução após delays progressivos
  setTimeout(playVideo, 300);
  setTimeout(playVideo, 1000);
  setTimeout(playVideo, 2000);
}

/**
 * Função para verificar a data atual e aplicar o tema de Natal
 * Natal: a partir de 16 de novembro (15 dias antes de dezembro)
 */
function verificarEpocaFestiva() {
  const hoje = new Date();
  const mes = hoje.getMonth() + 1; // 1-12
  const dia = hoje.getDate(); // 1-31
  const ano = hoje.getFullYear();

  // Remover todas as classes de tema existentes
  document.body.classList.remove("tema-natal");

  // Obter referências da imagem e vídeos do mascote
  const mascoteImg = document.getElementById("mascote-img");
  const mascoteVideoNormal = document.getElementById("mascote-video-normal");
  const mascoteVideo = document.getElementById("mascote-video");

  if (!mascoteVideoNormal || !mascoteVideo) return;

  // Verificar se estamos no período de Natal (a partir de 15 de novembro até o final de dezembro)
  // 15 de novembro = 15 dias antes de 1 de dezembro
  const isNatal = (mes === 11 && dia >= 15) || mes === 12;

  if (isNatal) {
    // Período de Natal - mostrar vídeo de Natal
    document.body.classList.add("tema-natal");

    // Esconder vídeo normal e mostrar vídeo de Natal
    if (mascoteVideoNormal) {
      mascoteVideoNormal.style.display = "none";
      mascoteVideoNormal.pause();
      mascoteVideoNormal.currentTime = 0;
    }

    if (mascoteImg) {
      mascoteImg.style.display = "none";
    }

    // Mostrar e reproduzir vídeo de Natal
    mostrarVideoMascote();
    console.log(`Tema Natal aplicado - Vídeo MP4 - Data: ${dia}/${mes}/${ano}`);
  } else {
    // Período normal - mostrar vídeo do mascote normal
    document.body.classList.remove("tema-natal");

    // Esconder vídeo de Natal
    if (mascoteVideo) {
      mascoteVideo.style.display = "none";
      mascoteVideo.style.visibility = "hidden";
      mascoteVideo.pause();
      mascoteVideo.currentTime = 0;
    }

    // Esconder imagem
    if (mascoteImg) {
      mascoteImg.style.display = "none";
    }

    // Mostrar e reproduzir vídeo normal
    if (mascoteVideoNormal) {
      mascoteVideoNormal.style.display = "block";
      mascoteVideoNormal.style.visibility = "visible";
      mascoteVideoNormal.style.opacity = "1";

      // Garantir que o vídeo normal está reproduzindo
      mascoteVideoNormal.load();
      const playNormalVideo = () => {
        mascoteVideoNormal.play().catch((e) => {
          console.log("Erro ao reproduzir vídeo normal:", e);
          setTimeout(() => {
            mascoteVideoNormal.play().catch((err) => {
              console.log(
                "Segunda tentativa de reprodução normal falhou:",
                err
              );
            });
          }, 500);
        });
      };

      if (mascoteVideoNormal.readyState >= 2) {
        playNormalVideo();
      } else {
        mascoteVideoNormal.addEventListener("canplay", playNormalVideo, {
          once: true,
        });
        mascoteVideoNormal.addEventListener("loadeddata", playNormalVideo, {
          once: true,
        });
      }

      setTimeout(playNormalVideo, 200);
    }

    console.log(`Mascote normal (vídeo) exibido - Data: ${dia}/${mes}/${ano}`);
  }
}

// =======================================================
// API PÚBLICA
// =======================================================

/**
 * Exporta funções para uso global (debugging e extensibilidade)
 * @namespace ArteTransportes
 */
window.ArteTransportes = {
  // Funções utilitárias
  showNotification,
  typeWriter,
  
  // Configurações
  CONFIG,
  
  // Funções de tema
  verificarEpocaFestiva,
  mostrarVideoMascote,
  
  // Informações de versão
  version: "1.0.0",
  lastUpdate: "2025-11-11",
};
