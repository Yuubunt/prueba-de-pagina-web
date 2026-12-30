(function () {
    const cards = Array.from(document.querySelectorAll('.juego-card'));
    const modals = Array.from(document.querySelectorAll('.modal'));
    const searchInput = document.getElementById('search-input');
    const filterButtons = Array.from(document.querySelectorAll('.filter-chip'));
    const counter = document.getElementById('games-counter');
    const emptyState = document.getElementById('empty-state');
    const randomBtn = document.getElementById('random-game-btn');
    const themeToggle = document.getElementById('theme-toggle');

    let activeModal = null;
    let lastTrigger = null;
    let currentFilter = 'todos';

    function getVisibleCards() {
        return cards.filter((card) => !card.hidden);
    }

    function openModal(modalId, triggerEl) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        if (activeModal && activeModal !== modal) {
            activeModal.classList.remove('is-open');
        }

        lastTrigger = triggerEl || document.activeElement;
        activeModal = modal;
        modal.classList.add('is-open');
        document.body.classList.add('modal-open');

        const closeBtn = modal.querySelector('.modal-cerrar');
        if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
        if (!activeModal) return;
        activeModal.classList.remove('is-open');
        document.body.classList.remove('modal-open');
        activeModal = null;

        if (lastTrigger && typeof lastTrigger.focus === 'function') {
            lastTrigger.focus();
            lastTrigger = null;
        }
    }

    function navigateModal(direction) {
        if (!activeModal) return;
        const visible = getVisibleCards();
        const pool = visible.length > 0 ? visible : cards;
        const currentCard = activeModal.closest('.juego-card');
        const index = pool.indexOf(currentCard);
        if (index === -1) return;

        const nextCard = pool[(index + direction + pool.length) % pool.length];
        const nextBtn = nextCard.querySelector('.card-trigger');
        const nextModalId = nextBtn && nextBtn.dataset.modal;
        if (nextModalId) {
            openModal(nextModalId, nextBtn);
        }
    }

    function applyFilters() {
        const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
        let visibleCount = 0;

        cards.forEach((card) => {
            const title = (card.dataset.title || '').toLowerCase();
            const genre = (card.dataset.genre || '').toLowerCase();
            const matchesGenre = currentFilter === 'todos' || genre === currentFilter;
            const matchesQuery = !query || title.includes(query) || genre.includes(query);
            const isVisible = matchesGenre && matchesQuery;

            card.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });

        if (counter) {
            counter.textContent = visibleCount === cards.length
                ? `${visibleCount} juegos`
                : `${visibleCount} de ${cards.length} juegos`;
        }

        if (emptyState) {
            emptyState.hidden = visibleCount > 0;
        }
    }

    // Abrir modales desde las tarjetas (sin onclick inline)
    cards.forEach((card) => {
        const trigger = card.querySelector('.card-trigger');
        if (!trigger) return;

        trigger.addEventListener('click', () => {
            const modalId = trigger.dataset.modal;
            if (modalId) openModal(modalId, trigger);
        });
    });

    // Cerrar con botón ×, clic en fondo oscuro y navegar con Anterior / Siguiente
    modals.forEach((modal) => {
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal();
            }
        });

        const closeBtn = modal.querySelector('.modal-cerrar');
        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }

        const prevBtn = modal.querySelector('[data-nav="prev"]');
        const nextBtn = modal.querySelector('[data-nav="next"]');
        if (prevBtn) prevBtn.addEventListener('click', () => navigateModal(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => navigateModal(1));
    });

    // Atajos de teclado: Esc, ← y →
    document.addEventListener('keydown', (event) => {
        if (!activeModal) return;
        if (event.key === 'Escape') closeModal();
        if (event.key === 'ArrowLeft') navigateModal(-1);
        if (event.key === 'ArrowRight') navigateModal(1);
    });

    // Búsqueda y filtros
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            currentFilter = btn.dataset.filter || 'todos';
            applyFilters();
        });
    });

    // Juego aleatorio
    if (randomBtn) {
        randomBtn.addEventListener('click', () => {
            const pool = getVisibleCards();
            const list = pool.length > 0 ? pool : cards;
            const pick = list[Math.floor(Math.random() * list.length)];
            const trigger = pick && pick.querySelector('.card-trigger');
            if (trigger && trigger.dataset.modal) {
                openModal(trigger.dataset.modal, trigger);
            }
        });
    }

    // Tema claro / oscuro persistente
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    function updateThemeButton() {
        if (!themeToggle) return;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        themeToggle.textContent = isDark ? '☀ Claro' : '☾ Oscuro';
        themeToggle.setAttribute('aria-pressed', String(isDark));
    }

    updateThemeButton();

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (isDark) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            }
            updateThemeButton();
        });
    }

    // Respaldo limpio si alguna imagen de img/ no está presente todavía
    document.querySelectorAll('.card-media img, .modal-media img').forEach((img) => {
        const markMissing = () => {
            const parent = img.parentElement;
            if (parent) parent.classList.add('is-missing');
        };
        img.addEventListener('error', markMissing);
        if (img.complete && img.naturalWidth === 0) markMissing();
    });

    applyFilters();
})();
