document.addEventListener("DOMContentLoaded", () => {
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    
    // Функция счетчика от 0 до target
    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000; // Длительность анимации в мс (2 секунды)
        const frameDuration = 1000 / 60; // 60 кадров в секунду
        const totalFrames = Math.round(duration / frameDuration);
        let frame = 0;

        const counter = setInterval(() => {
            frame++;
            // Функция плавности (Ease-Out) — счетчик немного замедляется к концу
            const progress = frame / totalFrames;
            const currentNumber = Math.round(target * (1 - Math.pow(1 - progress, 3)));

            el.textContent = currentNumber + suffix;

            if (frame === totalFrames) {
                clearInterval(counter);
                el.textContent = target + suffix; // Убеждаемся в точности финального числа
            }
        }, frameDuration);
    };

    // Наблюдатель за скроллом (IntersectionObserver)
    const observerOptions = {
        threshold: 0.3 // Анимация начнется, когда блок появится на 30% на экране
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Запускаем счетчик для каждого элемента
                statNumbers.forEach(num => animateCounter(num));
                // Отключаем наблюдение, чтобы анимация сработала только 1 раз при скролле
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats-banner');
    if (statsSection) {
        observer.observe(statsSection);
    }
});