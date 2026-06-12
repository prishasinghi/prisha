document.addEventListener('DOMContentLoaded', () => {
    console.log('Ramen World loaded!');

    // Simple Intersection Observer for scroll animations
    const cards = document.querySelectorAll('.ramen-card');
    
    // Initially hide cards
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // Don't unobserve if we want them to animate again, but usually once is better
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    cards.forEach(card => {
        observer.observe(card);
    });
});
