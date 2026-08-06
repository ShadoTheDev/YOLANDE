const modal = document.getElementById('product-modal');
const openBtn = document.getElementById('open-window');
const closeBtn = document.getElementById('close-window');

// Open modal
openBtn.addEventListener('click', () => {
    modal.showModal();
});

// Close modal via Close Button
closeBtn.addEventListener('click', () => {
    modal.close();
});

// Close modal when clicking outside on the backdrop
modal.addEventListener('click', (event) => {
    const rect = modal.getBoundingClientRect();
    const isInDialog = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
    );
    if (!isInDialog) {
        modal.close();
    }
});