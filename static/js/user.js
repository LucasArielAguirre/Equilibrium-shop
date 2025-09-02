    // Mostrar / ocultar formulario
    document.addEventListener("DOMContentLoaded", () => {
      const btn = document.getElementById("edit-profile-btn");
      const form = document.getElementById("edit-profile-form");
      btn.addEventListener("click", () => {
        form.classList.toggle("hidden");
      });
    });