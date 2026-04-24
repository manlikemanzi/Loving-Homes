document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.nav-links a');
    const pages = document.querySelectorAll('.page');
    let slideIndex = 0;

    window.navigateTo = (id) => {
        pages.forEach(p => p.classList.remove('active'));
        const targetPage = document.getElementById(id);
        if(targetPage) {
            targetPage.classList.add('active');
        }

        links.forEach(l => {
            l.classList.remove('active');
            if(l.getAttribute('data-target') === id) l.classList.add('active');
        });
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-target');
            navigateTo(target);
        });
    });

    function runCarousel() {
        const slides = document.querySelectorAll('.carousel-slide');
        if(slides.length === 0) return;
        
        slides.forEach(s => s.classList.remove('active'));
        slideIndex = (slideIndex + 1) % slides.length;
        slides[slideIndex].classList.add('active');
    }

    setInterval(runCarousel, 5000);
});