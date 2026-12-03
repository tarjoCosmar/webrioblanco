// Archivo de noticias: muestra las 10 más recientes y un botón para ver las anteriores.
// Las noticias ocultas no descargan sus imágenes ni videos hasta que se muestran.
document.addEventListener('DOMContentLoaded', () => {
    const POR_PAGINA = 10;
    const noticias = Array.from(document.querySelectorAll('#noticias-container > .noticia-item'));
    const bloque = document.querySelector('.ver-mas');
    if (!bloque || noticias.length <= POR_PAGINA) return;

    const boton = bloque.querySelector('.ver-mas-boton');
    const contador = bloque.querySelector('.ver-mas-contador');
    let visibles = POR_PAGINA;

    const actualizar = () => {
        noticias.forEach((n, i) => { n.hidden = i >= visibles; });
        contador.textContent = `Mostrando ${Math.min(visibles, noticias.length)} de ${noticias.length} noticias`;
        if (visibles >= noticias.length) {
            boton.hidden = true;
        }
    };

    boton.addEventListener('click', () => {
        const primeraNueva = noticias[visibles];
        visibles += POR_PAGINA;
        actualizar();
        // Llevar el foco a la primera noticia nueva (útil con teclado y lectores de pantalla)
        if (primeraNueva) {
            const titulo = primeraNueva.querySelector('.noticia-titulo');
            if (titulo) {
                titulo.setAttribute('tabindex', '-1');
                titulo.focus({ preventScroll: true });
            }
            primeraNueva.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });

    bloque.hidden = false;
    actualizar();
});
