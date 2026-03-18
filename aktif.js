// Aktif menü öğesini belirleme
document.querySelectorAll('.navbar-nav a').forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add('active');
    }
});
