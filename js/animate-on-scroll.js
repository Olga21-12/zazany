
document.addEventListener("DOMContentLoaded", function () {
    
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const observerOptions = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.30 
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            
            if (entry.isIntersecting) {                
                entry.target.classList.add('is-visible'); 
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);   
    animatedElements.forEach(element => {
        observer.observe(element);
    });
});
