document.addEventListener("DOMContentLoaded", () => {
    const perfil = document.querySelector(".perfil");
    perfil.style.opacity = "0";
    perfil.style.transition = "opacity 2s";

    setTimeout(() => {
        perfil.style.opacity = "1";
    }, 500);
});