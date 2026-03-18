// Sayfa Geçişi için Event Listener
document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href && !href.startsWith('#') && !href.includes('mailto')) {
            e.preventDefault();
            document.body.classList.add('page-exit');
            setTimeout(() => {
                window.location.href = href;
            }, 500); // 0.5 saniye bekleyip yönlendirme
        }
    });
});
