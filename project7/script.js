document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-btn, .footer-link, [data-page]');
    const pages = document.querySelectorAll('.page');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('nav');
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
        });

        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        const activeNavBtn = document.querySelector(`.nav-btn[data-page="${pageId}"]`);
        if (activeNavBtn) {
            activeNavBtn.classList.add('active');
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (window.innerWidth <= 768) {
            nav.classList.remove('active');
        }
    }

    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                showPage(pageId);
            }
        });
    });

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                service: document.getElementById('service').value,
                message: document.getElementById('message').value
            };

            console.log('Form submitted:', formData);

            contactForm.style.display = 'none';
            formSuccess.style.display = 'block';

            setTimeout(function() {
                formSuccess.style.display = 'none';
                contactForm.style.display = 'flex';
                contactForm.reset();
            }, 5000);
        });
    }

    const downloadButtons = document.querySelectorAll('.download-btn');
    downloadButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Thank you for your interest! This guide would be downloaded in a full implementation.');
        });
    });

    const readMoreButtons = document.querySelectorAll('.read-more-btn');
    readMoreButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            alert('This article would open in a full implementation. Thank you for your interest in healthy living!');
        });
    });

    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.feature-card, .service-card, .team-member, .tip-card');

        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;

            if (elementTop < window.innerHeight && elementBottom > 0) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    const initAnimations = () => {
        const elements = document.querySelectorAll('.feature-card, .service-card, .team-member, .tip-card');
        elements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
    };

    initAnimations();
    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);

    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            nav.classList.remove('active');
        }
    });
});
