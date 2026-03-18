const contactBox = document.querySelector('.contact-box');
const modal = document.querySelector('.modal');
const closeModal = document.querySelector('.modal-content .close');

contactBox.addEventListener('click', () => {
    modal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});
