(function () {
  'use strict';

  const WHATSAPP_NUMBER = '584129618102';
  const CONTACT_EMAIL = 'josuasalaverria@gmail.com';

  /* --------------------------------------------------------------------------
     Service Catalog Data (powers the Detail Modal & pre-filled quotes)
     -------------------------------------------------------------------------- */
  const SERVICES = {
    sistemas: {
      title: 'Desarrollo de Sistemas',
      tag: '01 // SOFTWARE A MEDIDA',
      image: 'assets/img/service-sistemas.jpg',
      description:
        'Diseñamos y desarrollamos plataformas web a la medida de tu operación: sistemas administrativos, ERP, CRM, portales corporativos y redes sociales con arquitectura limpia y escalable.',
      deliverables: [
        'Levantamiento de requerimientos y diseño de base de datos',
        'Desarrollo Full-Stack con Laravel, Angular, React o Next.js',
        'Gestión de usuarios, permisos por roles y paneles de métricas',
        'Documentación técnica, pruebas y despliegue en producción'
      ],
      selectValue: 'Desarrollo de Sistemas'
    },
    landing: {
      title: 'Landing Pages',
      tag: '02 // DISEÑO WEB DE ALTA CONVERSIÓN',
      image: 'assets/img/service-landing.jpg',
      description:
        'Páginas corporativas y landing pages modernas, veloces y pensadas estratégicamente para transformar visitantes en oportunidades reales de negocio.',
      deliverables: [
        'Diseño visual personalizado alineado a la identidad de tu marca',
        'Adaptación perfecta en escritorio, tablets y teléfonos móviles',
        'SEO técnico base, carga ultrarrápida y etiquetas Open Graph',
        'Botones directos a WhatsApp, formularios y analítica de visitas'
      ],
      selectValue: 'Landing Pages'
    },
    automatizacion: {
      title: 'Automatización y APIs',
      tag: '03 // INTEGRACIÓN DE PROCESOS & IA',
      image: 'assets/img/service-automatizacion.jpg',
      description:
        'Conectamos tus aplicaciones, reducimos trabajo manual y potenciamos tu negocio mediante APIs seguras, integraciones cloud y soluciones de Inteligencia Artificial con Python.',
      deliverables: [
        'Diseño y desarrollo de APIs REST y webhooks seguros',
        'Sincronización automática entre CRM, ERPs, hojas de cálculo y correo',
        'Automatización inteligente y asistentes basados en Python e IA',
        'Monitoreo de procesos, logs y manejo confiable de errores'
      ],
      selectValue: 'Automatización y APIs'
    },
    moviles: {
      title: 'Aplicaciones Móviles',
      tag: '04 // APPS NATIVAS Y MULTIPLATAFORMA',
      image: 'assets/img/service-moviles.jpg',
      description:
        'Construimos aplicaciones móviles intuitivas y rápidas para iOS y Android conectadas en tiempo real a tu ecosistema digital.',
      deliverables: [
        'Interfaces móviles fluidas centradas en la experiencia de usuario',
        'Integración en tiempo real con APIs, bases de datos y paneles web',
        'Notificaciones push, autenticación segura y funciones offline',
        'Acompañamiento para publicación en App Store y Google Play'
      ],
      selectValue: 'Aplicaciones Móviles'
    },
    ecommerce: {
      title: 'Tiendas Online',
      tag: '05 // E-COMMERCE Y PASARELAS DE PAGO',
      image: 'assets/img/service-ecommerce.jpg',
      description:
        'Comercios electrónicos completos, seguros y autogestionables para que vendas tus productos o servicios en línea las 24 horas.',
      deliverables: [
        'Catálogo administrable con categorías, variantes, precios y stock',
        'Integración con pasarelas de pago seguras y cálculo de envíos',
        'Flujo de compra optimizado para móvil y alta conversión',
        'Panel de control de pedidos, clientes, cupones y reportes'
      ],
      selectValue: 'Tiendas Online'
    },
    soporte: {
      title: 'Soporte Técnico',
      tag: '06 // MANTENIMIENTO Y SEGURIDAD CONTINUA',
      image: 'assets/img/service-soporte.jpg',
      description:
        'Protegemos y mantenemos al día tus sistemas y sitios web para garantizar disponibilidad, velocidad y tranquilidad operativa continua.',
      deliverables: [
        'Mantenimiento preventivo, respaldos automáticos y actualizaciones',
        'Revisión de vulnerabilidades y endurecimiento de seguridad',
        'Optimización de rendimiento en servidor, frontend y base de datos',
        'Resolución ágil de incidencias y evolución de nuevas funciones'
      ],
      selectValue: 'Soporte Técnico'
    }
  };

  /* --------------------------------------------------------------------------
     Theme Toggle (Dark / Light)
     -------------------------------------------------------------------------- */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  function setTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#071124' : '#f6f9fe');
    }
    try {
      localStorage.setItem('prodev-theme', theme);
    } catch (e) {}
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = htmlEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* --------------------------------------------------------------------------
     Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMobileMenu() {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  /* --------------------------------------------------------------------------
     Hero Interactive Showcase Tabs (with gentle auto-rotation)
     -------------------------------------------------------------------------- */
  const showcaseImg = document.getElementById('heroShowcaseImg');
  const showcaseTabs = Array.from(document.querySelectorAll('.showcase-tab'));
  let activeTabIndex = 0;
  let showcaseTimer = null;

  function activateShowcaseTab(index) {
    if (!showcaseImg || !showcaseTabs[index]) return;
    activeTabIndex = index;
    const tab = showcaseTabs[index];
    const nextSrc = tab.getAttribute('data-showcase-img');
    const nextAlt = tab.getAttribute('data-showcase-alt') || '';

    showcaseTabs.forEach(function (btn, i) {
      const isSelected = i === index;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    if (showcaseImg.getAttribute('src') === nextSrc) return;

    showcaseImg.classList.add('is-fading');
    window.setTimeout(function () {
      showcaseImg.setAttribute('src', nextSrc);
      showcaseImg.setAttribute('alt', nextAlt);
      showcaseImg.classList.remove('is-fading');
    }, 170);
  }

  function startShowcaseAutoplay() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    window.clearInterval(showcaseTimer);
    showcaseTimer = window.setInterval(function () {
      activateShowcaseTab((activeTabIndex + 1) % showcaseTabs.length);
    }, 5500);
  }

  showcaseTabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      activateShowcaseTab(index);
      startShowcaseAutoplay();
    });
  });

  if (showcaseTabs.length > 0) {
    startShowcaseAutoplay();
  }

  /* --------------------------------------------------------------------------
     Service Detail Modal
     -------------------------------------------------------------------------- */
  const modal = document.getElementById('serviceModal');
  const modalImg = document.getElementById('modalImg');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalList = document.getElementById('modalList');
  const modalQuoteBtn = document.getElementById('modalQuoteBtn');
  const modalWaBtn = document.getElementById('modalWaBtn');
  const serviceSelect = document.getElementById('clientService');
  let activeServiceKey = null;

  function openServiceModal(serviceKey) {
    const data = SERVICES[serviceKey];
    if (!data || !modal) return;
    activeServiceKey = serviceKey;

    modalImg.setAttribute('src', data.image);
    modalImg.setAttribute('alt', data.title);
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;

    modalList.innerHTML = '';
    data.deliverables.forEach(function (item) {
      const li = document.createElement('li');
      li.textContent = item;
      modalList.appendChild(li);
    });

    const waText = encodeURIComponent(
      'Hola ProDev Systems, me interesa conocer más sobre el servicio de ' + data.title + '.'
    );
    modalWaBtn.setAttribute('href', 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + waText);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeServiceModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.service-card').forEach(function (card) {
    const key = card.getAttribute('data-service-id');
    const media = card.querySelector('.service-card__media');
    const link = card.querySelector('[data-open-service]');

    if (media) {
      media.addEventListener('click', function () {
        openServiceModal(key);
      });
    }
    if (link) {
      link.addEventListener('click', function () {
        openServiceModal(key);
      });
    }
  });

  if (modal) {
    modal.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', closeServiceModal);
    });
  }

  if (modalQuoteBtn) {
    modalQuoteBtn.addEventListener('click', function () {
      const data = SERVICES[activeServiceKey];
      closeServiceModal();
      if (data && serviceSelect) {
        serviceSelect.value = data.selectValue;
      }
      const contactTarget =
        window.innerWidth <= 780
          ? document.getElementById('contactForm')
          : document.getElementById('contacto');
      if (contactTarget) {
        contactTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      const nameInput = document.getElementById('clientName');
      if (nameInput) {
        window.setTimeout(function () {
          nameInput.focus();
        }, 450);
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeServiceModal();
    }
  });

  /* --------------------------------------------------------------------------
     Copy Contact Info to Clipboard
     -------------------------------------------------------------------------- */
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      const original = btn.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          btn.textContent = '¡Copiado!';
          window.setTimeout(function () {
            btn.textContent = original;
          }, 1800);
        });
      }
    });
  });

  /* --------------------------------------------------------------------------
     Static-Friendly Contact Form (WhatsApp & Email)
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const sendEmailBtn = document.getElementById('sendEmailBtn');
  const formFeedback = document.getElementById('formFeedback');

  function getValidatedFormData() {
    const name = (document.getElementById('clientName').value || '').trim();
    const email = (document.getElementById('clientEmail').value || '').trim();
    const service = (document.getElementById('clientService').value || '').trim();
    const message = (document.getElementById('clientMessage').value || '').trim();

    if (!name || !email || !message) {
      formFeedback.textContent = 'Por favor completa tu nombre, correo y descripción del proyecto.';
      formFeedback.className = 'form-feedback is-error';
      return null;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      formFeedback.textContent = 'Por favor ingresa un correo electrónico válido.';
      formFeedback.className = 'form-feedback is-error';
      return null;
    }

    return { name: name, email: email, service: service, message: message };
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const data = getValidatedFormData();
      if (!data) return;

      const text = [
        'Hola ProDev Systems, solicito una cotización:',
        '',
        '• Nombre: ' + data.name,
        '• Correo: ' + data.email,
        '• Servicio: ' + data.service,
        '• Proyecto: ' + data.message
      ].join('\n');

      formFeedback.textContent = 'Abriendo WhatsApp con los detalles de tu solicitud...';
      formFeedback.className = 'form-feedback is-success';

      window.open(
        'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text),
        '_blank',
        'noopener,noreferrer'
      );
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', function () {
      const data = getValidatedFormData();
      if (!data) return;

      const subject = 'Cotización ProDev Systems — ' + data.service;
      const body = [
        'Hola ProDev Systems,',
        '',
        'Nombre: ' + data.name,
        'Correo: ' + data.email,
        'Servicio de interés: ' + data.service,
        '',
        'Descripción del proyecto:',
        data.message
      ].join('\n');

      formFeedback.textContent = 'Abriendo tu cliente de correo...';
      formFeedback.className = 'form-feedback is-success';

      window.location.href =
        'mailto:' +
        CONTACT_EMAIL +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body);
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal & Active Nav Link Highlight
     -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
          });
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );
    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  /* --------------------------------------------------------------------------
     Mobile Contact Scroll Target (land directly on the contact channels card)
     -------------------------------------------------------------------------- */
  const contactCard = document.getElementById('canales-contacto');
  if (contactCard) {
    document.querySelectorAll('a[href="#contacto"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (event) {
        if (window.innerWidth <= 780) {
          event.preventDefault();
          closeMobileMenu();
          contactCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Portfolio Category Filters (portafolio.html)
     -------------------------------------------------------------------------- */
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const caseCards = Array.from(document.querySelectorAll('.case-card'));

  if (filterPills.length && caseCards.length) {
    filterPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        const filter = pill.getAttribute('data-filter') || 'all';

        filterPills.forEach(function (btn) {
          const active = btn === pill;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });

        caseCards.forEach(function (card) {
          const categories = (card.getAttribute('data-category') || '').split(/\s+/);
          const show = filter === 'all' || categories.indexOf(filter) !== -1;
          card.classList.toggle('is-hidden', !show);
          if (show) {
            card.classList.add('is-visible');
          }
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     Portfolio Screenshot Gallery Switchers & Lightbox (portafolio.html)
     -------------------------------------------------------------------------- */
  const lightbox = document.getElementById('screenshotLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.setAttribute('src', src);
    lightboxImg.setAttribute('alt', alt || '');
    if (lightboxCaption) {
      lightboxCaption.textContent = alt || '';
    }
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.case-card__media--browser').forEach(function (mediaEl) {
    const imgEl = mediaEl.querySelector('[data-gallery-img]');
    const urlEl = mediaEl.querySelector('[data-gallery-url]');
    const tabs = Array.from(mediaEl.querySelectorAll('.gallery-tab'));

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const nextSrc = tab.getAttribute('data-src');
        const nextAlt = tab.getAttribute('data-alt') || '';
        const nextUrl = tab.getAttribute('data-url') || '';

        tabs.forEach(function (btn) {
          const active = btn === tab;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });

        if (urlEl && nextUrl) {
          urlEl.textContent = nextUrl;
        }

        if (imgEl && nextSrc && imgEl.getAttribute('src') !== nextSrc) {
          imgEl.classList.add('is-fading');
          window.setTimeout(function () {
            imgEl.setAttribute('src', nextSrc);
            imgEl.setAttribute('alt', nextAlt);
            imgEl.classList.remove('is-fading');
          }, 140);
        }
      });
    });

    mediaEl.querySelectorAll('[data-open-lightbox]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        if (!imgEl) return;
        openLightbox(imgEl.getAttribute('src'), imgEl.getAttribute('alt'));
      });
    });
  });

  if (lightbox) {
    lightbox.querySelectorAll('[data-close-lightbox]').forEach(function (el) {
      el.addEventListener('click', closeLightbox);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  /* Footer Year */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
