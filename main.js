(function () {
    const grid = document.getElementById('juegos-grid');
    const modal = document.getElementById('modal-juego');
    const modalMedia = document.getElementById('modal-media');
    const modalImg = document.getElementById('modal-imagen');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalDescripcion = document.getElementById('modal-descripcion');

    if (!grid || !modal || typeof JUEGOS === 'undefined') return;

    let lastTrigger = null;

    function attachImageFallback(img, container, fallbackText) {
        container.dataset.fallback = fallbackText;
        container.classList.remove('is-missing');

        img.onerror = () => {
            container.classList.add('is-missing');
        };
        img.onload = () => {
            container.classList.remove('is-missing');
        };
    }

    function encodeImagePath(path) {
        return path.split('/').map((segment) => encodeURIComponent(segment)).join('/');
    }

    // Convierte texto con saltos de línea y **negrita** en nodos DOM seguros
    function appendFormattedLine(parent, line) {
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        parts.forEach((part) => {
            if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
                const strong = document.createElement('b');
                strong.textContent = part.slice(2, -2);
                parent.appendChild(strong);
            } else if (part) {
                parent.appendChild(document.createTextNode(part));
            }
        });
    }

    function renderDescription(target, rawText) {
        target.textContent = '';
        const cleaned = (rawText || '').replace(/\r\n/g, '\n').trim();
        if (!cleaned) return;

        // Separa párrafos por líneas en blanco
        const paragraphs = cleaned.split(/\n\s*\n+/);
        paragraphs.forEach((paragraphText) => {
            const p = document.createElement('p');
            const lines = paragraphText.split('\n').map((l) => l.trim()).filter(Boolean);
            lines.forEach((line, idx) => {
                if (idx > 0) p.appendChild(document.createElement('br'));
                appendFormattedLine(p, line);
            });
            target.appendChild(p);
        });
    }

    function openModal(juego, triggerEl) {
        lastTrigger = triggerEl || document.activeElement;
        const safeSrc = encodeImagePath(juego.imagen);

        modalTitulo.textContent = juego.titulo;
        modalImg.alt = `Portada de ${juego.titulo}`;
        attachImageFallback(modalImg, modalMedia, juego.imagen);
        modalImg.src = safeSrc;
        renderDescription(modalDescripcion, juego.descripcion);

        modal.classList.add('is-open');
        document.body.classList.add('modal-open');
    }

    function closeModal() {
        if (!modal.classList.contains('is-open')) return;
        modal.classList.remove('is-open');
        document.body.classList.remove('modal-open');

        if (lastTrigger && typeof lastTrigger.focus === 'function') {
            lastTrigger.focus();
            lastTrigger = null;
        }
    }

    // Genera las tarjetas automáticamente desde JUEGOS
    const fragment = document.createDocumentFragment();
    JUEGOS.forEach((juego) => {
        const article = document.createElement('article');
        article.className = 'juego-card';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'card-trigger';
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.setAttribute('aria-controls', 'modal-juego');

        const media = document.createElement('div');
        media.className = 'card-media';
        const img = document.createElement('img');
        img.loading = 'lazy';
        img.alt = `Portada de ${juego.titulo}`;
        attachImageFallback(img, media, juego.imagen);
        img.src = encodeImagePath(juego.imagen);
        media.appendChild(img);

        const meta = document.createElement('div');
        meta.className = 'card-meta';
        const title = document.createElement('h2');
        title.className = 'card-title';
        title.textContent = juego.titulo;
        meta.appendChild(title);

        btn.appendChild(media);
        btn.appendChild(meta);
        btn.addEventListener('click', () => openModal(juego, btn));

        article.appendChild(btn);
        fragment.appendChild(article);
    });
    grid.appendChild(fragment);

    // Cerrar al hacer clic fuera del recuadro del modal
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Cerrar con la tecla Esc
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
})();
