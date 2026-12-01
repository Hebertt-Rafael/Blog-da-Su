const BLOG_DA_SU_CONFIG = {
  instagramUrl: "https://www.instagram.com/blogdasuoficial/",
  linktreeUrl: "https://linktr.ee/suelenmolina",
  yberaStoreUrl: "https://www.b2cstore.com.br/?parceiro=54832",
  vipGroupUrl: "https://abrir.link/omBlA"
};

// Catálogo real dos 13 Favoritos Ybera da Su (parceiro=54832)
const YBERA_FAVORITES = [
  {
    title: "Escova Progressiva 500g - Fashion Gold",
    price: "R$ 249",
    category: "alinhamento",
    badge: "Alinhamento",
    desc: "Alinhamento capilar sem formol com brilho espelhado, redução de volume e fios disciplinados.",
    url: "https://www.ybera.com/produto/escova-progressiva-500g-fashion-gold-150264?parceiro=54832"
  },
  {
    title: "Combo Escova Progressiva 500g Fashion Gold",
    price: "R$ 369",
    category: "alinhamento",
    badge: "Combo Alinhamento",
    desc: "Kit completo para fazer a transformação Fashion Gold em casa com manutenção e proteção dos fios.",
    url: "https://www.ybera.com/produto/combo-escova-progressiva-500g-fashion-gold-150261?parceiro=54832"
  },
  {
    title: "Kit Cronograma Capilar - Fashion Gold",
    price: "R$ 197",
    category: "cronograma",
    badge: "Mais pedido",
    desc: "Tratamento completo de hidratação, nutrição e reconstrução para recuperar a saúde e o brilho dos fios.",
    url: "https://www.ybera.com/produto/kit-cronograma-capilar-fashion-gold-150378?parceiro=54832"
  },
  {
    title: "Kit Cronograma Capilar com Shampoo 500ml - Fashion Gold",
    price: "R$ 259",
    category: "cronograma",
    badge: "Combo Completo",
    desc: "As 3 etapas do cronograma capilar combinadas ao Shampoo 500ml para cuidado contínuo no dia a dia.",
    url: "https://www.ybera.com/produto/kit-cronograma-capilar-com-shampoo-500ml-fashion-gold-150454?parceiro=54832"
  },
  {
    title: "Shampoo Cronograma Capilar 500ml Fashion Gold",
    price: "R$ 69",
    category: "cronograma",
    badge: "Limpeza Suave",
    desc: "Limpeza equilibrada que prepara os fios para receber as máscaras do cronograma sem ressecar.",
    url: "https://www.ybera.com/produto/shampoo-cronograma-capilar-500ml-fashion-gold-150460?parceiro=54832"
  },
  {
    title: "Combo Manutenção Coco Verde 300g/200g - Terra Coco",
    price: "R$ 159",
    category: "cronograma",
    badge: "Nutrição",
    desc: "Cuidado diário com ativos do coco verde para devolver maciez e combater o ressecamento das pontas.",
    url: "https://www.ybera.com/produto/combo-manutencao-coco-verde-300g-200g-terra-coco-150325?parceiro=54832"
  },
  {
    title: "Óleo de Mirra Reparador 60ml - Ybera Paris",
    price: "R$ 159",
    category: "reparacao",
    badge: "Finalizador",
    desc: "Elixir reparador para selar pontas duplas, controlar o frizz e dar toque aveludado sem pesar.",
    url: "https://www.ybera.com/produto/oleo-de-mirra-reparador-60ml-ybera-paris-150875?parceiro=54832"
  },
  {
    title: "Óleo De Mirra Reparador 90ml Refil - Ybera Paris",
    price: "R$ 139",
    category: "reparacao",
    badge: "Refil Econômico",
    desc: "Versão refil 90ml para repor seu Óleo de Mirra favorito com ainda mais economia no dia a dia.",
    url: "https://www.ybera.com/produto/oleo-de-mirra-reparador-90ml-refil-ybera-paris-150935?parceiro=54832"
  },
  {
    title: "Leave-in Multifunção Universal 250g - Ybera Paris",
    price: "R$ 87",
    category: "alinhamento",
    badge: "Proteção Térmica",
    desc: "Desembaraço imediato, proteção térmica e finalização leve para qualquer curvatura de fio.",
    url: "https://www.ybera.com/produto/leave-in-multifuncao-universal-250g-ybera-paris-150953?parceiro=54832"
  },
  {
    title: "Combo Linha Vello Alfa-Lactobaby - Ybera Paris",
    price: "R$ 384",
    category: "antiqueda",
    badge: "Terapia Capilar",
    desc: "Tratamento completo para fortalecimento da raiz, vitalidade do couro cabeludo e crescimento saudável.",
    url: "https://www.ybera.com/produto/combo-linha-vello-alfa-lactobaby-ybera-paris-150903?parceiro=54832"
  },
  {
    title: "Soro Vello Alfa-Lactobaby - Ybera Paris",
    price: "R$ 179",
    category: "antiqueda",
    badge: "Estímulo da Raiz",
    desc: "Soro concentrado para auxiliar na densidade, nutrição do folículo e fortalecimento dos fios.",
    url: "https://www.ybera.com/produto/soro-vello-alfa-lactobaby-ybera-paris-150907?parceiro=54832"
  },
  {
    title: "Combo 100Tímetros Antiqueda Capilar - Fashion Gold",
    price: "R$ 239",
    category: "antiqueda",
    badge: "Antiqueda",
    desc: "Combinação direcionada para reduzir a queda, fortalecer a fibra e estimular o crescimento capilar.",
    url: "https://www.ybera.com/produto/combo-100timetros-antiqueda-capilar-fashion-gold-150314?parceiro=54832"
  },
  {
    title: "Kit 100Timetros Nova Embalagem - 90 Capsulas",
    price: "R$ 229",
    category: "antiqueda",
    badge: "De dentro pra fora",
    desc: "Suplementação em cápsulas da linha 100Tímetros para nutrir unhas, pele e crescimento dos fios.",
    url: "https://www.ybera.com/produto/kit-100timetros-nova-embalagem-90-capsulas-150279?parceiro=54832"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initPillarFilter();
  renderYberaProducts();
  initYberaFilter();
  initHairQuiz();
  initReflections();
  initYberaModal();
  initContactForm();
});

function initMobileMenu() {
  const toggleBtn = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggleBtn || !drawer) return;

  const closeMenu = () => {
    toggleBtn.setAttribute("aria-expanded", "false");
    drawer.hidden = true;
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
    drawer.hidden = isExpanded;
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

function initPillarFilter() {
  const tabs = document.querySelectorAll(".pillar-tab");
  const cards = document.querySelectorAll("#pillars-grid .pillar-card");
  if (!tabs.length || !cards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selected = tab.dataset.pillar;

      tabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const match = selected === "todos" || card.dataset.category === selected;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

function renderYberaProducts() {
  const grid = document.getElementById("ybera-grid");
  if (!grid) return;

  grid.innerHTML = "";
  YBERA_FAVORITES.forEach((item, idx) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.yberaCat = item.category;

    card.innerHTML = `
      <div class="product-top-row">
        <span class="product-badge">${item.badge}</span>
        <span class="product-price">${item.price}</span>
      </div>
      <h3>${item.title}</h3>
      <p class="product-desc">${item.desc}</p>
      <div class="product-actions">
        <a
          class="btn btn-primary btn-block"
          href="${item.url}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Comprar oficial ↗
        </a>
        <button type="button" class="btn-link-subtle ybera-detail-btn" data-index="${idx}">
          Ver detalhes ou tirar dúvida
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function initYberaFilter() {
  const chips = document.querySelectorAll("[data-ybera-filter]");
  const cards = document.querySelectorAll("#ybera-grid .product-card");
  if (!chips.length || !cards.length) return;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.yberaFilter;

      chips.forEach((item) => item.classList.toggle("is-active", item === chip));
      cards.forEach((card) => {
        const match = filter === "todos" || card.dataset.yberaCat === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

function initHairQuiz() {
  const options = document.querySelectorAll("[data-quiz-need]");
  const priceEl = document.getElementById("quiz-rec-price");
  const titleEl = document.getElementById("quiz-rec-title");
  const descEl = document.getElementById("quiz-rec-desc");
  const linkEl = document.getElementById("quiz-cta-link");
  if (!options.length || !priceEl || !titleEl || !descEl || !linkEl) return;

  const recommendations = {
    frizz: {
      price: "Indicação • R$ 249",
      title: "Escova Progressiva 500g - Fashion Gold",
      desc: "Alinhamento profissional sem formol com brilho espelhado e maciez duradoura.",
      url: "https://www.ybera.com/produto/escova-progressiva-500g-fashion-gold-150264?parceiro=54832"
    },
    cronograma: {
      price: "Indicação • R$ 197",
      title: "Kit Cronograma Capilar - Fashion Gold",
      desc: "Hidratação, nutrição e reconstrução completas para recuperar a saúde e o movimento dos fios.",
      url: "https://www.ybera.com/produto/kit-cronograma-capilar-fashion-gold-150378?parceiro=54832"
    },
    seco: {
      price: "Indicação • R$ 159",
      title: "Combo Manutenção Coco Verde - Terra Coco",
      desc: "Nutrição profunda com ativos do coco verde para devolver maciez às pontas ressecadas.",
      url: "https://www.ybera.com/produto/combo-manutencao-coco-verde-300g-200g-terra-coco-150325?parceiro=54832"
    },
    queda: {
      price: "Indicação • R$ 239",
      title: "Combo 100Tímetros Antiqueda Capilar - Fashion Gold",
      desc: "Fórmula voltada ao fortalecimento da raiz, redução da queda e estímulo ao crescimento.",
      url: "https://www.ybera.com/produto/combo-100timetros-antiqueda-capilar-fashion-gold-150314?parceiro=54832"
    }
  };

  options.forEach((btn) => {
    btn.addEventListener("click", () => {
      const rec = recommendations[btn.dataset.quizNeed];
      if (!rec) return;

      options.forEach((opt) => opt.classList.toggle("is-active", opt === btn));
      priceEl.textContent = rec.price;
      titleEl.textContent = rec.title;
      descEl.textContent = rec.desc;
      linkEl.href = rec.url;
    });
  });
}

function initReflections() {
  const quoteEl = document.getElementById("reflection-quote");
  const nextBtn = document.getElementById("next-reflection-btn");
  const copyBtn = document.getElementById("copy-reflection-btn");
  const feedbackEl = document.getElementById("copy-feedback");
  if (!quoteEl || !nextBtn || !copyBtn) return;

  const reflections = [
    "“Tudo no tempo de Deus. O que hoje parece demora, amanhã se revela preparo, cuidado e propósito.”",
    "“Não compare o seu bastidor com o palco de ninguém: cada família tem o seu ritmo e a sua beleza real.”",
    "“Um café quente, uma oração sincera e um sorriso leve já mudam a direção de um dia inteiro.”",
    "“Cuidar de si mesma não é vaidade — é gratidão pela vida que Deus confiou às suas mãos.”"
  ];

  let index = 0;

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % reflections.length;
    quoteEl.textContent = reflections[index];
    if (feedbackEl) feedbackEl.textContent = "";
  });

  copyBtn.addEventListener("click", async () => {
    const text = `${quoteEl.textContent} — @blogdasuoficial`;
    try {
      await navigator.clipboard.writeText(text);
      if (feedbackEl) feedbackEl.textContent = "Reflexão copiada! Pronta para compartilhar.";
    } catch {
      if (feedbackEl) feedbackEl.textContent = "Selecione e copie a frase acima para compartilhar.";
    }
  });
}

function initYberaModal() {
  const modal = document.getElementById("ybera-modal");
  const closeBtn = document.getElementById("modal-close");
  const categoryEl = document.getElementById("modal-category");
  const titleEl = document.getElementById("modal-title");
  const priceEl = document.getElementById("modal-price");
  const descEl = document.getElementById("modal-description");
  const buyLinkEl = document.getElementById("modal-buy-link");
  const grid = document.getElementById("ybera-grid");
  if (!modal || !closeBtn || !titleEl || !priceEl || !descEl || !buyLinkEl || !grid) return;

  const openModal = (item) => {
    if (categoryEl) categoryEl.textContent = `🚀 ${item.badge} • Parceiro 54832`;
    titleEl.textContent = item.title;
    priceEl.textContent = item.price;
    descEl.textContent = item.desc;
    buyLinkEl.href = item.url;
    modal.hidden = false;
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
  };

  grid.addEventListener("click", (event) => {
    const btn = event.target.closest(".ybera-detail-btn");
    if (!btn) return;
    const item = YBERA_FAVORITES[Number(btn.dataset.index)];
    if (item) openModal(item);
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const nome = form.nome.value.trim();
    const assunto = form.assunto.value;
    const mensagem = form.mensagem.value.trim();

    if (!nome || !mensagem) {
      statusEl.textContent = "Por favor, preencha seu nome e sua mensagem antes de continuar.";
      return;
    }

    const compiled = `Olá Su (@blogdasuoficial)! Me chamo ${nome}. Assunto: ${assunto}. Mensagem: ${mensagem}`;

    try {
      await navigator.clipboard.writeText(compiled);
      statusEl.innerHTML =
        `Mensagem copiada com sucesso! Envie no <a href="${BLOG_DA_SU_CONFIG.vipGroupUrl}" target="_blank" rel="noopener noreferrer">Grupo VIP da Su ↗</a> ou no <a href="${BLOG_DA_SU_CONFIG.instagramUrl}" target="_blank" rel="noopener noreferrer">Direct do @blogdasuoficial ↗</a>.`;
      form.reset();
    } catch {
      statusEl.textContent = `Mensagem pronta para enviar no @blogdasuoficial: "${compiled}"`;
    }
  });
}
