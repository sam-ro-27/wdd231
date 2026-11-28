const timestamp = document.querySelector("#timestamp");
if (timestamp) {
    timestamp.value = new Date().toISOString();
}

document.querySelectorAll(".modal-link").forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        const modal = document.getElementById(link.dataset.modal);
        if (modal) {
            modal.showModal();
        }
    });
});

document.querySelectorAll(".close-modal").forEach(function (button) {
    button.addEventListener("click", function () {
        const dialog = button.closest("dialog");
        if (dialog) {
            dialog.close();
        }
    });
});