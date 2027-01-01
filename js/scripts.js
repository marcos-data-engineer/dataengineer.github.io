(function() {

    const headerLinks = document.querySelectorAll('header a');
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu a');
    const allLinks = [...headerLinks, ...mobileMenuLinks];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    allLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            
            // Treat as normal link if no-scroll class
            if (this.classList.contains('no-scroll')) return;
            
            const heading = this.getAttribute('href');
            
            // Check if the href is a valid CSS selector (starts with #)
            if (heading && heading.startsWith('#')) {
                e.preventDefault();
                
                const targetElement = document.querySelector(heading);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: reducedMotion ? 'auto' : 'smooth',
                        block: 'start'
                    });
                    
                    // Focus on the target element for accessibility
                    targetElement.focus();
                    
                    const mobileMenu = document.querySelector('.mobile-menu');
                    if (mobileMenu && mobileMenu.classList.contains('open')) {
                        mobileMenu.classList.remove('open');
                        const mobileMenuIcon = document.querySelector('.mobile-menu-icon');
                        if (mobileMenuIcon) {
                            mobileMenuIcon.setAttribute('aria-expanded', 'false');
                        }
                    }
                }
            }
        });
    });
    
    const scrollToTopButtons = document.querySelectorAll('[id^="to-top"]');
    
    scrollToTopButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? 'auto' : 'smooth'
            });
            const header = document.querySelector('header');
            if (header) {
                header.focus();
            }
        });
    });

    // Progressive "Load more" for Projects grid (all cards stay in DOM for SEO/a11y)
    const projectsGrid = document.querySelector('#projects .projects-grid');
    if (projectsGrid) {
        const cards = Array.from(projectsGrid.querySelectorAll('.project-card'));
        const INITIAL = 8;
        const STEP = 4;
        if (cards.length > INITIAL) {
            const lang = (document.documentElement.lang || 'pt').slice(0, 2).toLowerCase();
            const labels = {
                pt: { more: (n) => `Carregar mais projetos (${n} restantes)`, less: 'Mostrar menos' },
                es: { more: (n) => `Cargar más proyectos (${n} restantes)`, less: 'Mostrar menos' },
                fr: { more: (n) => `Charger plus de projets (${n} restants)`, less: 'Afficher moins' },
                it: { more: (n) => `Carica altri progetti (${n} rimanenti)`, less: 'Mostra meno' },
                de: { more: (n) => `Weitere Projekte laden (${n} übrig)`, less: 'Weniger anzeigen' },
                en: { more: (n) => `Load more projects (${n} remaining)`, less: 'Show less' }
            }[lang] || { more: (n) => `Carregar mais projetos (${n} restantes)`, less: 'Mostrar menos' };

            let visible = INITIAL;
            const wrap = document.createElement('div');
            wrap.className = 'projects-more-wrap';
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn btn-outline projects-more-btn';
            wrap.appendChild(btn);
            projectsGrid.insertAdjacentElement('afterend', wrap);

            const render = function() {
                cards.forEach(function(card, idx) {
                    card.classList.toggle('is-hidden', idx >= visible);
                });
                const remaining = Math.max(0, cards.length - visible);
                if (remaining > 0) {
                    btn.innerHTML = `<i class="fa fa-chevron-down" aria-hidden="true"></i> ${labels.more(remaining)}`;
                    btn.setAttribute('aria-expanded', 'false');
                } else {
                    btn.innerHTML = `<i class="fa fa-chevron-up" aria-hidden="true"></i> ${labels.less}`;
                    btn.setAttribute('aria-expanded', 'true');
                }
            };

            btn.addEventListener('click', function() {
                if (visible >= cards.length) {
                    visible = INITIAL;
                    render();
                    const section = document.querySelector('#projects');
                    if (section) {
                        section.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
                    }
                } else {
                    visible = Math.min(cards.length, visible + STEP);
                    render();
                }
            });

            render();
        }
    }

})();