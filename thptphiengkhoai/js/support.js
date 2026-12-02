const supportModal = document.getElementById('support-modal');
const supportOpen = document.getElementById('support-open');
const supportClose = document.getElementById('support-close');

supportOpen.addEventListener('click', function () {
    supportModal.showModal();
});

supportClose.addEventListener('click', function () {
    supportModal.close();
});

supportModal.addEventListener('click', function (event) {
    if (event.target === supportModal) supportModal.close();
});
