document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.getElementById('nav-links');
    if (!hamburger || !nav) return;

    const navLinks = Array.from(nav.querySelectorAll('a') || []);

    function setOpen(isOpen) {
        hamburger.classList.toggle('open', isOpen);
        nav.classList.toggle('open', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
    }

    function toggle() {
        setOpen(!hamburger.classList.contains('open'));
    }

    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggle();
    });

    // Close when a nav link is clicked (mobile)
    navLinks.forEach(link => link.addEventListener('click', () => {
        if (hamburger.classList.contains('open')) setOpen(false);
    }));

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && hamburger.classList.contains('open')) setOpen(false);
    });

    // Close when clicking outside nav
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !hamburger.contains(e.target) && hamburger.classList.contains('open')) {
            setOpen(false);
        }
    });

    // Optional: close on window resize to desktop layout
    window.addEventListener('resize', () => {
        // Adjust breakpoint if your CSS uses a different width
        if (window.innerWidth > 768 && hamburger.classList.contains('open')) {
            setOpen(false);
        }
    });

    // Smooth scroll for in-page links
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            const href = a.getAttribute('href') || '';
            const targetId = href.startsWith('#') ? href.slice(1) : href;
            if (!targetId) return; // ignore plain "#" anchors
            const target = document.getElementById(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // close mobile nav after click
                if (hamburger.classList.contains('open')) setOpen(false);
            }
        });
    });

    // Contact form: simple client-side validation + feedback
    const form = document.getElementById('contact-form');
    if (form) {
        function showMessage(text, type = 'success') {
            let el = document.createElement('div');
            el.className = `form-toast ${type}`;
            el.textContent = text;
            form.prepend(el);
            // small delay so transition runs
            setTimeout(() => el.classList.add('visible'), 10);
            setTimeout(() => el.classList.remove('visible'), 3000);
            setTimeout(() => el.remove(), 3500);
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // safely query inputs (may be missing in current markup)
            const nameInput = form.querySelector('#full-name');
            const emailInput = form.querySelector('#email-address');
            const subjectInput = form.querySelector('#subject');
            const messageInput = form.querySelector('#message');

            const name = nameInput ? nameInput.value.trim() : '';
            const email = emailInput ? emailInput.value.trim() : '';
            const subject = subjectInput ? subjectInput.value.trim() : '';
            const message = messageInput ? messageInput.value.trim() : '';

            if (!name || !email || !subject || !message) {
                showMessage('Please fill out all required fields.', 'error');
                return;
            }

            // Here you would submit to your backend. We'll show success feedback.
            form.reset();
            showMessage('Thanks — your message was sent!', 'success');
        });
    }

    // Reveal-on-scroll: add .visible when elements enter viewport
    (function initRevealOnScroll() {
        const items = document.querySelectorAll('.reveal');
        if (!items.length) return;

        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12 });
            items.forEach(el => io.observe(el));
        } else {
            // fallback: reveal all immediately
            items.forEach(el => el.classList.add('visible'));
        }
    })();
});