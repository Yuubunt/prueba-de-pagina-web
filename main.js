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

    cards.forEach((card) => {
        const trigger = card.querySelector('.card-trigger');
        if (!trigger) return;

        trigger.addEventListener('click', () => {
            const modalId = trigger.dataset.modal;
            if (modalId) openModal(modalId, trigger);
        });
    });

    // Cerrar al hacer clic fuera del recuadro del modal
    modals.forEach((modal) => {
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal();
            }
        });
    });

    // Cerrar con la tecla Esc
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && activeModal) {
            closeModal();
        }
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
