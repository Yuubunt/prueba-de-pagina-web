(function () {
    const cards = Array.from(document.querySelectorAll('.juego-card'));
    const modals = Array.from(document.querySelectorAll('.modal'));

    let activeModal = null;
    let lastTrigger = null;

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
        const currentCard = activeModal.closest('.juego-card');
        const index = cards.indexOf(currentCard);
        if (index === -1) return;

        const nextCard = cards[(index + direction + cards.length) % cards.length];
        const nextBtn = nextCard.querySelector('.card-trigger');
        const nextModalId = nextBtn && nextBtn.dataset.modal;
        if (nextModalId) {
            openModal(nextModalId, nextBtn);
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

    // Respaldo visual si alguna imagen de img/ no carga
    document.querySelectorAll('.card-media img, .modal-media img').forEach((img) => {
        const markMissing = () => {
            const parent = img.parentElement;
            if (parent) parent.classList.add('is-missing');
        };
        img.addEventListener('error', markMissing);
        if (img.complete && img.naturalWidth === 0) markMissing();
    });
})();
