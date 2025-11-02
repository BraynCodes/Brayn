// Fast Preloader Hide (moved from inline for better performance)
document.addEventListener('DOMContentLoaded', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(function() {
            preloader.classList.add('loaded');
            setTimeout(function() { preloader.style.display = 'none'; }, 300);
        }, 500);
    }
});

// Stack logo loader animation: show one logo at a time in a loop
document.addEventListener('DOMContentLoaded', function() {
    var loader = document.getElementById('stack-logo-loader');
    if (!loader) return;
    var items = loader.querySelectorAll('.stack-logo-item');
    var current = 0;
    function showLogo(idx) {
        items.forEach(function(item, i) {
            item.style.display = (i === idx) ? 'block' : 'none';
        });
    }
    function nextLogo() {
        current = (current + 1) % items.length;
        showLogo(current);
    }
    showLogo(current);
    setInterval(nextLogo, 1200);
});

// Lazy loading for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
});
