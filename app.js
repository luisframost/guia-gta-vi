(() => {
  "use strict";

  const searchPages = [
    { title: "Inicio: guías y novedades", description: "Guía independiente en español sobre Grand Theft Auto VI y Leonida.", url: "index.html", keywords: "inicio guias gta vi gta 6 leonida" },
    { title: "Trucos y secretos de GTA VI", description: "Guía de códigos, desbloqueos, secuencias de cruceta, vehículos, armas, clima y filtros visuales.", url: "trucos-y-secretos.html", keywords: "trucos secretos códigos codigos dinero concentración concentracion blindaje armadura búsqueda busqueda calor borrachera armas munición municion explosivas combate lanzacohetes paracaídas paracaidas caída caida alcohol granadas molotov carreras nitro vehículos vehiculos maibatsu boomazoom pumper mtl bomberos excavadora hvy bulldozer rhino tanque lazar p-996 lazer caza airboat hidrodeslizador banshee bravado emerus progen thrax truffade sparrow nagasaki speeder lancha 700 sanchez flamenco clima meteorológico meteorologico hora relojes filtros cataclismo muñecas gloria vhs crt neon girlypop teléfono telefono cruceta arriba abajo derecha izquierda ps5 xbox jason lucia wa ink gellhorn thrillbilly boone vamos martha ridgeway" },
    { title: "Actividades secundarias y coleccionables", description: "Organiza eventos, encuentros y coleccionables con una ruta paso a paso.", url: "misiones-secundarias.html", keywords: "misiones secundarias actividades eventos aleatorios coleccionables recompensas leonida" },
    { title: "Preguntas frecuentes sobre GTA VI", description: "Información sobre plataformas, historia, mecánicas y datos confirmados.", url: "faq.html", keywords: "faq preguntas frecuentes plataformas ps5 xbox historia requisitos pc" },
    { title: "Política de privacidad", description: "Información sobre cookies, publicidad de terceros, Google AdSense y DART.", url: "privacidad.html", keywords: "privacidad cookies anuncios publicidad google adsense dart datos" },
    { title: "Términos de uso", description: "Condiciones de uso y aviso de sitio de fans no afiliado a Rockstar Games.", url: "terminos.html", keywords: "terminos legal fans no afiliado rockstar" },
    { title: "Contacto", description: "Envía correcciones o sugerencias al equipo de Guía Leonida.", url: "contacto.html", keywords: "contacto sugerencias correcciones comunidad formulario" }
  ];

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isExpanded));
      nav.classList.toggle("is-open", !isExpanded);
    });
    nav.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement && window.matchMedia("(max-width: 699px)").matches) {
        menuButton.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
  }

  const cheatSearch = document.querySelector("#cheat-search");
  const cheatCategory = document.querySelector("#cheat-category");
  const cheatCount = document.querySelector("#cheat-count");
  const cheatRows = [...document.querySelectorAll("[data-cheat-row]")];
  if (cheatSearch instanceof HTMLInputElement && cheatCategory instanceof HTMLSelectElement && cheatCount && cheatRows.length) {
    const normalizeText = (value) => value
      .toLocaleLowerCase("es")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    const categoryNames = {
      player: "Jugador",
      weapons: "Armas",
      vehicles: "Vehículos",
      environment: "Entorno",
      filters: "Filtros"
    };
    const renderCheats = () => {
      const terms = normalizeText(cheatSearch.value.trim()).split(/\s+/).filter(Boolean);
      const category = cheatCategory.value;
      let visibleCount = 0;
      for (const row of cheatRows) {
        const content = normalizeText(`${row.textContent} ${row.dataset.search || ""}`);
        const matches = (!category || row.dataset.cheatCategory === category)
          && terms.every((term) => content.includes(term));
        row.hidden = !matches;
        if (matches) visibleCount += 1;
      }
      for (const section of document.querySelectorAll(".cheat-category")) {
        section.hidden = !section.querySelector("[data-cheat-row]:not([hidden])");
      }
      const total = cheatRows.length;
      if (visibleCount === 0) {
        cheatCount.textContent = "No hay fichas que coincidan. Las 17 fichas anunciadas que no se detallaron tampoco aparecen en esta tabla.";
        return;
      }
      const selectedCategory = category ? ` en ${categoryNames[category]}` : "";
      cheatCount.textContent = `Mostrando ${visibleCount} de ${total} fichas detalladas${selectedCategory}; faltan 17 de las 61 anunciadas.`;
    };
    cheatSearch.addEventListener("input", renderCheats);
    cheatCategory.addEventListener("change", renderCheats);
    renderCheats();
  }

  const searchForm = document.querySelector(".search-form");
  const searchInput = document.querySelector("#site-search");
  const resultsContainer = document.querySelector(".search-results");
  const searchStatus = document.querySelector(".search-status");
  if (searchForm && searchInput && resultsContainer && searchStatus) {
    const renderSearch = () => {
      const query = searchInput.value.trim().toLocaleLowerCase("es");
      resultsContainer.replaceChildren();
      if (!query) {
        searchStatus.textContent = "";
        return;
      }
      const terms = query.split(/\s+/).filter(Boolean);
      const matches = searchPages.filter((page) => {
        const content = `${page.title} ${page.description} ${page.keywords}`.toLocaleLowerCase("es");
        return terms.every((term) => content.includes(term));
      });
      searchStatus.textContent = matches.length
        ? `${matches.length} ${matches.length === 1 ? "resultado" : "resultados"} para «${searchInput.value.trim()}»`
        : `No encontramos resultados para «${searchInput.value.trim()}». Prueba con otra palabra.`;
      for (const page of matches) {
        const article = document.createElement("article");
        article.className = "search-result";
        const link = document.createElement("a");
        link.href = page.url;
        link.textContent = page.title;
        const description = document.createElement("p");
        description.textContent = page.description;
        article.append(link, description);
        resultsContainer.append(article);
      }
    };
    searchInput.addEventListener("input", renderSearch);
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      renderSearch();
      searchInput.focus();
    });
  }

  const faqItems = [...document.querySelectorAll(".faq-item")];
  for (const item of faqItems) {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      for (const otherItem of faqItems) {
        if (otherItem !== item) otherItem.open = false;
      }
    });
  }

  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm instanceof HTMLFormElement) {
    const endpoint = contactForm.getAttribute("action") || "";
    const status = contactForm.querySelector(".form-status");
    const isConfigured = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
    if (!isConfigured) {
      contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (status) status.textContent = "El formulario aún no está configurado. El propietario debe reemplazar el ID de Formspree en contacto.html antes de publicar.";
      });
    } else {
      contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (status) status.textContent = "Enviando…";
        const submitButton = contactForm.querySelector('button[type="submit"]');
        if (submitButton instanceof HTMLButtonElement) submitButton.disabled = true;
        try {
          const response = await fetch(endpoint, {
            method: "POST",
            body: new FormData(contactForm),
            headers: { Accept: "application/json" }
          });
          if (!response.ok) throw new Error(`El servicio respondió con estado ${response.status}.`);
          contactForm.reset();
          if (status) status.textContent = "Gracias. Tu mensaje se ha enviado correctamente.";
        } catch (error) {
          if (status) status.textContent = error instanceof Error
            ? `No se pudo enviar el mensaje. ${error.message} Inténtalo de nuevo más tarde.`
            : "No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.";
        } finally {
          if (submitButton instanceof HTMLButtonElement) submitButton.disabled = false;
        }
      });
    }
  }
})();
