document.addEventListener("DOMContentLoaded", function() {
    // Referencias a los elementos del DOM
    const modal = document.getElementById("image-modal");
    const modalImg = document.getElementById("expanded-image");
    const closeBtn = document.querySelector(".close-modal");
    const galleryItems = document.querySelectorAll(".gallery-item img");

    // Abrir el modal al hacer clic en una imagen
    galleryItems.forEach(item => {
        item.addEventListener("click", function() {
            modal.style.display = "flex";
            modalImg.src = this.src; // Pasa la ruta de la imagen seleccionada al modal
        });
    });

    // Cerrar el modal al hacer clic en la "X"
    closeBtn.addEventListener("click", function() {
        modal.style.display = "none";
    });

    // Cerrar el modal al hacer clic fuera de la imagen
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
});