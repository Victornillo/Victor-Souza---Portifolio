document.addEventListener("DOMContentLoaded", () => {
    const botao = document.getElementById("toggleTheme");
    const body = document.body;

    // Switch: lua à esquerda (escuro), sol à direita (claro)
    botao.innerHTML =
        '<i class="fas fa-moon" aria-hidden="true"></i>' +
        '<i class="fas fa-sun" aria-hidden="true"></i>' +
        '<span class="knob"></span>';

    // Obs.: a classe "dark-mode" deixa o site CLARO
    const aplicar = (claro) => {
        body.classList.toggle("dark-mode", claro);
        botao.setAttribute("aria-pressed", String(claro));
        botao.setAttribute("aria-label", claro ? "Mudar para tema escuro" : "Mudar para tema claro");
        botao.title = botao.getAttribute("aria-label");
    };

    let claro = false;
    try { claro = localStorage.getItem("theme") === "dark"; } catch (e) {}
    aplicar(claro);

    botao.addEventListener("click", () => {
        claro = !body.classList.contains("dark-mode");
        aplicar(claro);
        try { localStorage.setItem("theme", claro ? "dark" : "light"); } catch (e) {}
    });
});
