// Инициализация анимаций AOS
AOS.init({
    duration: 1200,
    once: true
});

// Плавный скролл вниз
document.querySelector('.scroll-icon').addEventListener('click', () => {
    window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
    });
});