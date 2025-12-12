document.addEventListener('DOMContentLoaded', () => {
    // Создаем модальное окно
    const modal = document.createElement('div');
    modal.id = 'imageModal';
    modal.className = 'image-modal';
    modal.innerHTML = `
        <span class="modal-close">&times;</span>
        <img class="modal-content" id="modalImage" alt="Увеличенное изображение">
        <div id="modalCaption" class="modal-caption"></div>
    `;
    document.body.appendChild(modal);

    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const closeBtn = modal.querySelector('.modal-close');

    // Открытие модального окна
    const openModal = (src, alt) => {
        modalImg.src = src;
        modalImg.alt = alt || 'Изображение';
        if (modalCaption) modalCaption.textContent = alt || 'Изображение';
        modal.style.display = 'block';
        setTimeout(() => modal.classList.add('show'), 10);
        document.body.style.overflow = 'hidden';
    };

    // Закрытие модального окна
    const closeModal = () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }, 300);
    };

    // Обработчики для изображений
    document.querySelectorAll('.pet-image, .logo, .about-logo-bottom, .story-image img').forEach(img => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            openModal(img.src, img.alt);
        });
    });

    // Обработчики закрытия
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => e.target === modal && closeModal());
    document.addEventListener('keydown', (e) => e.key === 'Escape' && modal.classList.contains('show') && closeModal());
});