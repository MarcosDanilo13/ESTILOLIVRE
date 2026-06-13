// Comportamentos Interativos - Barbearia Estilo Livre

document.addEventListener('DOMContentLoaded', function () {
  
  // 1. Navbar Scrolled Effect
  const navbar = document.querySelector('.navbar');
  
  function checkScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  }

  // Verifica ao carregar a página e ao rolar
  checkScroll();
  window.addEventListener('scroll', checkScroll);

  // 2. Fechar menu mobile ao clicar em um link
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  const bsCollapse = navbarCollapse ? new bootstrap.Collapse(navbarCollapse, { toggle: false }) : null;

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        bsCollapse.toggle();
      }
    });
  });

  // 3. ScrollSpy Ativo com Intersection Observer
  const sections = document.querySelectorAll('section, header');
  const navItems = document.querySelectorAll('.navbar-nav .nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Aciona quando a seção ocupa a parte central da viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    if (section.id) {
      observer.observe(section);
    }
  });

  // 4. Animações de Elementos ao Rolar a Página (Scroll-Reveal)
  const revealElements = document.querySelectorAll('.service-card, .about-image-wrapper, .about-content, .contact-info-card, .contact-form');
  
  // Adiciona estilo de transição inicial
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target); // Anima apenas uma vez
      }
    });
  }, {
    root: null,
    threshold: 0.1
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 5. Validação e Simulação do Envio de Formulário de Contato
  const contactForm = document.getElementById('contactForm');
  const successModalEl = document.getElementById('successModal');
  const successModal = successModalEl ? new bootstrap.Modal(successModalEl) : null;

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      event.stopPropagation();

      // Validação padrão do HTML5
      if (!contactForm.checkValidity()) {
        contactForm.classList.add('was-validated');
      } else {
        // Se o formulário for válido, simula o envio
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        // Efeito de Carregamento no Botão
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Enviando...';

        setTimeout(() => {
          // Restaura o botão
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
          
          // Abre o Modal de Sucesso
          if (successModal) {
            successModal.show();
          }

          // Limpa o formulário e remove a validação do Bootstrap
          contactForm.reset();
          contactForm.classList.remove('was-validated');
        }, 1500); // 1.5s de delay simulado
      }
    }, false);
  }
});
