
/* SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
    '.section-heading, .about-content, .skill-card, .project-card, .cert-card, .achievement-card, .contact-content'
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
});


/* ACTIVE NAVBAR LINK */

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {

    let currentSection = '';

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute('id');
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }

    });

});


/* BACK TO TOP BUTTON */

const topButton = document.createElement('button');

topButton.innerHTML = '↑';
topButton.id = 'backToTop';
topButton.setAttribute('aria-label', 'Back to top');

document.body.appendChild(topButton);

window.addEventListener('scroll', () => {

    if (window.scrollY > 400) {
        topButton.classList.add('visible');
    } else {
        topButton.classList.remove('visible');
    }

});

topButton.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});


/* HOME TEXT ENTRANCE */

window.addEventListener('load', () => {

    const homeContent = document.querySelector('.home-content');

    if (homeContent) {
        homeContent.classList.add('home-visible');
    }

});
