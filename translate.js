document.addEventListener("DOMContentLoaded", () => {
    const elementsToTranslate = [
        "about",
        "abilities",
        "contact",
        "MySocialNetwork",
        "myname",
        "knowledge",
        "schedule",
        "programacaoo",
        "ocupation",
        "im",
        "about_me",
        "my_socials",
        "hello",
        "name",
        "role",
        "bio",
        "download_cv",
        "languages",
        "myLast",
        "all",
        "linktree",
        "pinterest",
        "todo"
    ];

    const languageSelector = document.getElementById("languageSelector");

    async function loadTranslations(lang) {
        try {
            const response = await fetch("translations.json");
            const translations = await response.json();

            elementsToTranslate.forEach((id) => {
                const element = document.getElementById(id);
                if (element) {
                    element.innerText = translations[lang][id];
                }
            });
        } catch (error) {
            console.error("Erro ao carregar as traduções:", error);
        }
    }

    
    const botoes = languageSelector.querySelectorAll("button[data-lang]");

    function setLang(lang) {
        botoes.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
        languageSelector.classList.toggle("en", lang === "en");
        document.documentElement.lang = lang === "en" ? "en" : "pt-br";
        try { localStorage.setItem("lang", lang); } catch (e) {}
        loadTranslations(lang);
    }

    let inicial = "pt";
    try { inicial = localStorage.getItem("lang") || "pt"; } catch (e) {}
    setLang(inicial);

    botoes.forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
});
