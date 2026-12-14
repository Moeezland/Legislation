
fetch('components/header.html')
    .then(response => {
        if (!response.ok) {
            throw new Error('Header could not be loaded');
        }
        return response.text();
    })
    .then(async html => {
        document.getElementById('site-header').innerHTML = html;

        // Official government banner
        const toggleBtn = document.querySelector('.gov-banner__toggle');
        const panel = document.getElementById('gov-banner-panel');

        if (toggleBtn && panel) {
            toggleBtn.addEventListener('click', () => {
                const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
                toggleBtn.setAttribute('aria-expanded', String(!expanded));
                panel.classList.toggle('open', !expanded);
            });
        }

        // Responsive navigation and search panel
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        const headerTools = document.querySelector('.header-tools');

        if (menuToggle && headerTools) {
            menuToggle.addEventListener('click', () => {
                const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
                const shouldOpen = !isOpen;

                menuToggle.setAttribute('aria-expanded', String(shouldOpen));
                headerTools.classList.toggle('mobile-open', shouldOpen);
                menuToggle.setAttribute(
                    'aria-label',
                    shouldOpen ? 'Close navigation menu' : 'Open navigation menu'
                );
            });
        }
    })
    .catch(error => console.error(error));
