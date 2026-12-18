document.addEventListener('DOMContentLoaded', () => {
    
    // Настройки Observer
    const options = {
        threshold: 0.1, // Срабатывает когда 10% элемента видно
        rootMargin: "0px 0px -50px 0px" // Небольшой отступ снизу
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // После появления можно отключить наблюдение (опционально)
                // observer.unobserve(entry.target);
            }
        });
    }, options);

    // Находим все элементы с классом .anim-target
    const targets = document.querySelectorAll('.anim-target');
    targets.forEach(target => {
        observer.observe(target);
    });
});