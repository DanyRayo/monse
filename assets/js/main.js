// scripts.js
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    const parallaxSections = document.querySelectorAll('.parallax-section');

    parallaxSections.forEach(section => {
        const speed = 0.5; // Ajusta la velocidad del parallax
        const offset = scrollPosition * speed;
        section.style.backgroundPositionY = `${offset}px`;
    });
});