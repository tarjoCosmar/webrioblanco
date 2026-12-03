// Menú del diseño nuevo (igual que sinai.gob.ec): botón hamburguesa en móviles.
document.addEventListener('DOMContentLoaded', () => {
    // Si el enlace apunta a una sección desplegable (ej. transparencia.html#rendicion-2023), abrirla
    if (location.hash) {
        const destino = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (destino && destino.tagName === 'DETAILS') {
            destino.open = true;
            destino.scrollIntoView();
        }
    }

    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (!hamburger || !navLinks) return;

    const cerrar = () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    hamburger.addEventListener('click', () => {
        const abierto = navLinks.classList.toggle('active');
        hamburger.classList.toggle('active', abierto);
        hamburger.setAttribute('aria-expanded', abierto ? 'true' : 'false');
        document.body.style.overflow = abierto ? 'hidden' : '';
    });

    // Cerrar el menú al elegir un enlace
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', cerrar));
});
