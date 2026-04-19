document.addEventListener("DOMContentLoaded", () => {
    console.log("Página cargada correctamente 🌴");

    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        link.addEventListener("click", () => {
            alert("Navegando a sección...");
        });
    });
});