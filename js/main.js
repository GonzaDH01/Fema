// Initialize AOS (Animate on Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Smooth scroll for navigation links
    const links = document.querySelectorAll('nav a, .hero-btns a');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, // Offset for fixed header
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Form submission handle (prevent default for demo)
    const form = document.getElementById('femaContact');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('¡Gracias por su consulta! El equipo de FEMA se contactará con usted a la brevedad.');
            form.reset();
        });
    }

    // Scroll effect for Navbar
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(10, 15, 10, 0.95)';
            nav.style.padding = '12px 48px';
            nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
        } else {
            nav.style.background = 'rgba(10, 15, 10, 0.85)';
            nav.style.padding = '16px 48px';
            nav.style.boxShadow = 'none';
        }
    });
});
