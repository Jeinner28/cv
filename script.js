  const modal = document.getElementById("emailModal");
  const emailBtn = document.getElementById("emailBtn"); 
  const closeBtn = document.querySelector(".close");

  // Abrir modal
  emailBtn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.style.display = "flex";
    modal.classList.remove("hide");
    modal.classList.add("show");
  });

  // Función para cerrar con animación
  function closeModal() {
    modal.classList.remove("show");
    modal.classList.add("hide");
    setTimeout(() => {
      modal.style.display = "none";
    }, 300); // coincide con la duración de la animación
  }

  // Cerrar modal con la X
  closeBtn.addEventListener("click", closeModal);

  // Cerrar modal haciendo clic fuera del contenido
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });





// Listas de las secciones
// Recorremos cada sección de la página
document.querySelectorAll("section").forEach(section => {
  const accordions = section.querySelectorAll(".accordion-item");
  const display = section.querySelector(".accordion-display");

  accordions.forEach(item => {
    const title = item.querySelector(".accordion-title");

    title.addEventListener("click", () => {
      // Remueve "active" de todos los items de esta sección
      accordions.forEach(i => i.classList.remove("active"));

      // Activa el item clicado
      item.classList.add("active");

      // Si el display estaba oculto, lo mostramos
      if (display.style.display === "none" || display.style.display === "") {
        display.style.display = "block";
      }

      // Animación fade out → cambio de contenido → fade in
      display.classList.add("fade");
      setTimeout(() => {
        const content = item.getAttribute("data-content");
        display.innerHTML = `<p>${content}</p>`;
        display.classList.remove("fade");
      }, 300);
    });
  });
});
