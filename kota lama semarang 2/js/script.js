// Initialize all animations and functionality when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Navbar animation on page load
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.style.opacity = '0';
        navbar.style.transform = 'translateY(-20px)';
        navbar.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

        setTimeout(() => {
            navbar.style.opacity = '1';
            navbar.style.transform = 'translateY(0)';
        }, 100);
    }

    // Hero section animation on page load
    const heroContent = document.querySelector('.hero .content');
    if (heroContent) {
        const heroH1 = heroContent.querySelector('h1');
        const heroP = heroContent.querySelector('p');
        const heroCta = heroContent.querySelector('.cta');

        if (heroH1) {
            heroH1.classList.add('fade-in-up');
        }
        if (heroP) {
            setTimeout(() => {
                heroP.classList.add('fade-in-up');
            }, 200);
        }
        if (heroCta) {
            setTimeout(() => {
                heroCta.classList.add('fade-in-up');
            }, 400);
        }
    }
});

//toggle class active
const navbarNav = document.querySelector('.navbar-nav');
//ketika hamburger menu di klik
document.querySelector('#hamburger-menu').onclick = () => {
    navbarNav.classList.toggle('active');
}

//klik di luar side bar untuk menghilangkan nav
const hamburger = document.querySelector('#hamburger-menu');

document.addEventListener('click', function(e){
    if(!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
        navbarNav.classList.remove('active')
    }
})

// Smooth scroll untuk navigasi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            navbarNav.classList.remove('active');
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(1, 1, 1, 0.95)';
    } else {
        navbar.style.backgroundColor = 'rgba(1, 1, 1, 0.8)';
    }
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Terima kasih! Pesan Anda telah dikirim. Kami akan menghubungi Anda segera.');
        this.reset();
    });
}

// Newsletter form handler
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        alert(`Terima kasih! Email ${email} telah berhasil terdaftar untuk newsletter kami.`);
        this.reset();
    });
}

// Scroll animation observer
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const scrollObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            scrollObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe sections with scroll animations
document.addEventListener('DOMContentLoaded', function() {
    // About section
    const aboutImg = document.querySelector('.about .about-img');
    const aboutContent = document.querySelector('.about .content');
    const aboutH2 = document.querySelector('.about h2');

    if (aboutH2) {
        aboutH2.classList.add('scroll-fade-in');
        scrollObserver.observe(aboutH2);
    }
    if (aboutImg) {
        aboutImg.classList.add('scroll-fade-in-left');
        scrollObserver.observe(aboutImg);
    }
    if (aboutContent) {
        aboutContent.classList.add('scroll-fade-in-right');
        scrollObserver.observe(aboutContent);
    }

    // Menu section
    const menuH2 = document.querySelector('.menu h2');
    const menuP = document.querySelector('.menu > p');

    if (menuH2) {
        menuH2.classList.add('scroll-fade-in');
        scrollObserver.observe(menuH2);
    }
    if (menuP) {
        menuP.classList.add('scroll-fade-in');
        scrollObserver.observe(menuP);
    }

    // Menu cards
    document.querySelectorAll('.menu-card').forEach((card, index) => {
        card.classList.add('scroll-fade-in');
        card.style.transitionDelay = `${index * 0.1}s`;
        scrollObserver.observe(card);
    });

    // Aside section headers
    const asideH2 = document.querySelector('.aside-content h2');
    const asideH3 = document.querySelector('.aside-info h3');

    if (asideH2) {
        asideH2.classList.add('scroll-fade-in');
        scrollObserver.observe(asideH2);
    }
    if (asideH3) {
        asideH3.classList.add('scroll-fade-in');
        scrollObserver.observe(asideH3);
    }

    // Testimoni cards
    document.querySelectorAll('.testimoni-card').forEach((card, index) => {
        card.classList.add('scroll-fade-in-left');
        card.style.transitionDelay = `${index * 0.15}s`;
        scrollObserver.observe(card);
    });

    // Info cards
    document.querySelectorAll('.info-card').forEach((card, index) => {
        card.classList.add('scroll-fade-in-right');
        card.style.transitionDelay = `${index * 0.1}s`;
        scrollObserver.observe(card);
    });

    // Contact section
    const contactH2 = document.querySelector('.contact h2');
    const contactP = document.querySelector('.contact > p');
    const contactRow = document.querySelector('.contact .row');

    if (contactH2) {
        contactH2.classList.add('scroll-fade-in');
        scrollObserver.observe(contactH2);
    }
    if (contactP) {
        contactP.classList.add('scroll-fade-in');
        scrollObserver.observe(contactP);
    }
    if (contactRow) {
        contactRow.classList.add('scroll-fade-in');
        scrollObserver.observe(contactRow);
    }

    // Footer
    const footerSection = document.querySelector('.footer');
    if (footerSection) {
        footerSection.classList.add('scroll-fade-in');
        scrollObserver.observe(footerSection);
    }
});
