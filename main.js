/* ============================================
   NEXUS SUMMIT 2026 - MAIN JAVASCRIPT
   Diseñado por Jean Avalos
============================================ */

(function() {
    'use strict';

    /* ============================================
       PRELOADER
    ============================================ */
    window.addEventListener('load', function() {
        const preloader = document.getElementById('preloader');
        setTimeout(function() {
            preloader.classList.add('hidden');
            setTimeout(function() {
                preloader.style.display = 'none';
            }, 500);
        }, 1500);
    });

    /* ============================================
       NAVBAR SCROLL EFFECT
    ============================================ */
    const navbar = document.querySelector('.nav-glass-summit');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    /* ============================================
       SMOOTH SCROLLING FOR ANCHOR LINKS
    ============================================ */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or if it's a bootstrap toggle
            if (href === '#' || this.getAttribute('data-bs-toggle')) {
                return;
            }

            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });

    /* ============================================
       COUNTDOWN TIMER
    ============================================ */
    function initCountdown() {
        // Fecha del evento: 15 de Junio, 2026
        const eventDate = new Date('June 15, 2026 09:00:00').getTime();

        const countdown = setInterval(function() {
            const now = new Date().getTime();
            const distance = eventDate - now;

            // Cálculos de tiempo
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Actualizar el DOM
            const daysEl = document.getElementById('days');
            const hoursEl = document.getElementById('hours');
            const minutesEl = document.getElementById('minutes');
            const secondsEl = document.getElementById('seconds');

            if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
            if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
            if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
            if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');

            // Si el evento ya pasó
            if (distance < 0) {
                clearInterval(countdown);
                if (daysEl) daysEl.textContent = '00';
                if (hoursEl) hoursEl.textContent = '00';
                if (minutesEl) minutesEl.textContent = '00';
                if (secondsEl) secondsEl.textContent = '00';
            }
        }, 1000);
    }

    /* ============================================
       COUNTER ANIMATION
    ============================================ */
    function animateCounter(element, target, duration = 2000) {
        let current = 0;
        const increment = target / (duration / 16);
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        
        updateCounter();
    }

    // Inicializar contadores cuando sean visibles
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.counter').forEach(counter => {
        counterObserver.observe(counter);
    });

    /* ============================================
       PARTICLES BACKGROUND
    ============================================ */
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;

        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            const size = Math.random() * 4 + 1;
            const startX = Math.random() * 100;
            const duration = Math.random() * 10 + 10;
            const delay = Math.random() * 5;

            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = startX + '%';
            particle.style.animationDuration = duration + 's';
            particle.style.animationDelay = delay + 's';

            particlesContainer.appendChild(particle);
        }
    }

    /* ============================================
       SCROLL TO TOP BUTTON
    ============================================ */
    function initScrollTopButton() {
        const scrollTopBtn = document.getElementById('scrollTop');
        if (!scrollTopBtn) return;

        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ============================================
       NAVBAR ACTIVE LINK ON SCROLL
    ============================================ */
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id], header[id]');
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

        window.addEventListener('scroll', function() {
            let current = '';
            const scrollPos = window.pageYOffset + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;

                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === '#' + current) {
                    link.classList.add('active');
                }
            });
        });
    }

    /* ============================================
       PARALLAX EFFECT
    ============================================ */
    function initParallax() {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.glow-overlay');
            
            parallaxElements.forEach(element => {
                const speed = 0.5;
                element.style.transform = `translateX(-50%) translateY(${scrolled * speed}px)`;
            });
        });
    }

    /* ============================================
       FORM VALIDATION & SUBMISSION
    ============================================ */
    function initForms() {
        const newsletterForm = document.querySelector('.newsletter-form');
        
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const emailInput = this.querySelector('input[type="email"]');
                const email = emailInput.value;

                if (validateEmail(email)) {
                    // Aquí iría la lógica de envío real
                    showNotification('¡Gracias por suscribirte! Pronto recibirás nuestras actualizaciones.', 'success');
                    emailInput.value = '';
                } else {
                    showNotification('Por favor, ingresa un email válido.', 'error');
                }
            });
        }
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showNotification(message, type) {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #00f2ff 0%, #00b8c4 100%)' : '#ff4444'};
            color: ${type === 'success' ? '#0a0a0a' : '#ffffff'};
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            font-weight: 600;
            animation: slideInRight 0.5s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.5s ease reverse';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 3000);
    }

    /* ============================================
       TICKET CARD HOVER EFFECTS
    ============================================ */
    function initTicketCardEffects() {
        const ticketCards = document.querySelectorAll('.ticket-card');
        
        ticketCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    /* ============================================
       SPEAKER CARD ANIMATIONS
    ============================================ */
    function initSpeakerCards() {
        const speakerCards = document.querySelectorAll('.speaker-card');
        
        speakerCards.forEach(card => {
            const img = card.querySelector('.speaker-img-wrapper img');
            
            card.addEventListener('mouseenter', function() {
                if (img) {
                    img.style.transform = 'scale(1.1) rotate(2deg)';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                if (img) {
                    img.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });
    }

    /* ============================================
       ANIMATED GRADIENT BACKGROUND
    ============================================ */
    function animateGradient() {
        const glowOverlay = document.querySelector('.glow-overlay');
        if (!glowOverlay) return;

        let hue = 180;
        setInterval(() => {
            hue = (hue + 1) % 360;
            glowOverlay.style.background = `radial-gradient(circle, hsla(${hue}, 100%, 50%, 0.1) 0%, transparent 70%)`;
        }, 100);
    }

    /* ============================================
       LAZY LOADING IMAGES
    ============================================ */
    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    /* ============================================
       MOUSE TRAIL EFFECT (OPCIONAL)
    ============================================ */
    function initMouseTrail() {
        const hero = document.querySelector('.hero-summit');
        if (!hero) return;

        hero.addEventListener('mousemove', function(e) {
            const trail = document.createElement('div');
            trail.style.cssText = `
                position: absolute;
                width: 10px;
                height: 10px;
                background: radial-gradient(circle, rgba(0, 242, 255, 0.5) 0%, transparent 70%);
                border-radius: 50%;
                pointer-events: none;
                left: ${e.pageX}px;
                top: ${e.pageY}px;
                transform: translate(-50%, -50%);
                animation: fadeOut 1s ease forwards;
                z-index: 1;
            `;
            
            this.appendChild(trail);
            
            setTimeout(() => {
                trail.remove();
            }, 1000);
        });
    }

    /* ============================================
       AOS (ANIMATE ON SCROLL) INITIALIZATION
    ============================================ */
    function initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                easing: 'ease-out-cubic',
                once: true,
                offset: 100,
                delay: 50
            });
        }
    }

    /* ============================================
       TYPING EFFECT FOR HERO TITLE (OPCIONAL)
    ============================================ */
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    /* ============================================
       INITIALIZE ALL FUNCTIONS
    ============================================ */
    function init() {
        initCountdown();
        createParticles();
        initScrollTopButton();
        updateActiveNavLink();
        initParallax();
        initForms();
        initTicketCardEffects();
        initSpeakerCards();
        initLazyLoading();
        initAOS();
        
        // Opcional: descomentar para efectos adicionales
        // animateGradient();
        // initMouseTrail();
    }

    // Esperar a que el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();

/* ============================================
   UTILITY FUNCTIONS
============================================ */

// Función para formatear fechas
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('es-ES', options);
}

// Función para detectar si es dispositivo móvil
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Función para obtener parámetros de URL
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// Añadir estilos para la animación fadeOut
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(2);
        }
    }
`;
document.head.appendChild(style);

/* ============================================
   CONSOLE MESSAGE
============================================ */
console.log('%c🚀 NEXUS SUMMIT 2026 ', 'background: linear-gradient(135deg, #00f2ff 0%, #00b8c4 100%); color: #0a0a0a; font-size: 20px; font-weight: bold; padding: 10px 20px; border-radius: 5px;');
console.log('%cDiseñado por Jean Avalos', 'color: #00f2ff; font-size: 14px; font-weight: bold;');
console.log('%c¿Interesado en crear tu propio evento? Contáctame!', 'color: #888; font-size: 12px;');