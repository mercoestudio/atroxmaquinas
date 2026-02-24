const HERO_FALLBACK = [
  {
    capa: 'images/dobradeira-bg.png',
    cidade: 'Linha industrial Atrox',
    nome: 'DOBRADEIRAS',
    tamanho:
      'Dobra precisa de chapas de aço e inox com repetibilidade industrial.',
  },
  {
    capa: 'images/guilhotina-bg.png',
    cidade: 'Linha industrial Atrox',
    nome: 'GUILHOTINAS',
    tamanho:
      'Corte rápido e limpo de chapas com segurança e alta produtividade.',
  },
  {
    capa: 'images/metaleira-bg.png',
    cidade: 'Linha industrial Atrox',
    nome: 'METALEIRAS',
    tamanho: 'Punções, cortes e entalhes em uma máquina compacta e versátil.',
  },
  {
    capa: 'images/perfiladeira-bg.png',
    cidade: 'Linha industrial Atrox',
    nome: 'PERFILADEIRAS',
    tamanho: 'Perfilação contínua com estabilidade para linhas de produção.',
  },
];

const PORTFOLIO_PAGE = 'portfolio-maquinas.html';

const EMPREENDIMENTOS_FALLBACK = [
  {
    capa: 'images/maquinas-placehooder.png',
    nome: 'CORTE DE CHAPAS DE AÇO',
    tamanho: 'Corte industrial com repetibilidade e acabamento',
    link: PORTFOLIO_PAGE,
  },
  {
    capa: 'images/maquinas-placehooder.png',
    nome: 'DOBRA DE CHAPA DE INOX',
    tamanho: 'Dobra precisa para chapas inox',
    link: PORTFOLIO_PAGE,
  },
  {
    capa: 'images/maquinas-placehooder.png',
    nome: 'DOBRA DE CHAPAS DE AÇO',
    tamanho: 'Produtividade para dobramento de aço',
    link: PORTFOLIO_PAGE,
  },
  {
    capa: 'images/maquinas-placehooder.png',
    nome: 'LÂMINAS PARA PORTAS',
    tamanho: 'Componentes para linhas de portas',
    link: PORTFOLIO_PAGE,
  },
  {
    capa: 'images/maquinas-placehooder.png',
    nome: 'MÁQUINA DE PERFILAR',
    tamanho: 'Perfilação contínua para diferentes geometrias',
    link: PORTFOLIO_PAGE,
  },
  {
    capa: 'images/maquinas-placehooder.png',
    nome: 'MÁQUINAS DE DOBRA',
    tamanho: 'Linhas de dobra para diversas espessuras',
    link: PORTFOLIO_PAGE,
  },
  {
    capa: 'images/maquinas-placehooder.png',
    nome: 'MÁQUINAS HIDRÁULICAS CN',
    tamanho: 'Controle numérico para operações robustas',
    link: PORTFOLIO_PAGE,
  },
  {
    capa: 'images/maquinas-placehooder.png',
    nome: 'MÁQUINAS HIDRÁULICAS CNC',
    tamanho: 'Precisão CNC para alto desempenho',
    link: PORTFOLIO_PAGE,
  },
  {
    capa: 'images/maquinas-placehooder.png',
    nome: 'PORTAS DE GALPÃO',
    tamanho: 'Soluções para produção de portas industriais',
    link: PORTFOLIO_PAGE,
  },
  {
    capa: 'images/maquinas-placehooder.png',
    nome: 'PRENSA HIDRÁULICA',
    tamanho: 'Força e controle para diferentes capacidades',
    link: PORTFOLIO_PAGE,
  },
];

const CONTACT_ESTADOS = [
  'São Paulo',
  'Paraná',
  'Santa Catarina',
  'Rio Grande do Sul',
  'Minas Gerais',
  'Outro estado',
];
const CONTACT_LINHAS = [
  'Corte de Chapas de Aço',
  'Dobra de Chapa de Inox',
  'Dobra de Chapas de Aço',
  'Lâminas para Portas',
  'Máquina de Perfilar',
  'Máquinas de Dobra',
  'Máquinas Hidráulicas CN',
  'Máquinas Hidráulicas CNC',
  'Portas de Galpão',
  'Prensa Hidráulica',
  'Outra necessidade',
];
const WHATSAPP_PHONE = '5511991465610';
const MAX_MACHINE_SEARCH_RESULTS = 8;

const normalizeForSearch = (value = '') =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

const toSlug = (value = '') =>
  normalizeForSearch(value)
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');

const buildMachinePageUrl = (value) => `maquinas/${toSlug(value)}.html`;

const getMachineSuggestionCategory = (name) => {
  const line = normalizeForSearch(name);
  if (line.includes('corte')) return 'Corte de chapas';
  if (line.includes('dobra')) return 'Dobra de chapas';
  if (line.includes('perfil')) return 'Perfilação';
  if (line.includes('prensa')) return 'Prensagem';
  if (line.includes('porta')) return 'Portas de galpão';
  if (line.includes('hidraul')) return 'Linha hidráulica';
  return 'Linha industrial';
};

const MACHINE_SEARCH_ITEMS = (() => {
  const machines = [
    {
      nome: 'Dobradeira',
      categoria: 'Dobra de chapas',
      termos: ['dobra', 'chapas', 'cn', 'cnc', 'inox'],
      url: buildMachinePageUrl('Dobradeira'),
    },
    {
      nome: 'Guilhotina',
      categoria: 'Corte de chapas',
      termos: ['corte', 'chapas', 'aco', 'hidraulica'],
      url: buildMachinePageUrl('Guilhotina'),
    },
    {
      nome: 'Metaleira',
      categoria: 'Corte e punção',
      termos: ['metal', 'puncao', 'corte', 'entalhe'],
      url: buildMachinePageUrl('Metaleira'),
    },
    {
      nome: 'Perfiladeira',
      categoria: 'Perfilação',
      termos: ['perfilacao', 'perfis', 'galpao'],
      url: buildMachinePageUrl('Perfiladeira'),
    },
    {
      nome: 'Prensa Hidráulica',
      categoria: 'Prensagem',
      termos: ['prensa', 'hidraulica'],
      url: buildMachinePageUrl('Prensa Hidráulica'),
    },
  ];

  CONTACT_LINHAS.forEach((linha) => {
    if (normalizeForSearch(linha) === 'outra necessidade') return;
    const exists = machines.some(
      (item) => normalizeForSearch(item.nome) === normalizeForSearch(linha),
    );
    if (!exists) {
      machines.push({
        nome: linha,
        categoria: getMachineSuggestionCategory(linha),
        termos: [linha],
        url: buildMachinePageUrl(linha),
      });
    }
  });

  return machines;
})();

const applyDataBackgrounds = (scope = document) => {
  scope.querySelectorAll('[data-bg]').forEach((element) => {
    element.style.backgroundImage = `url(${element.getAttribute('data-bg')})`;
  });
};

const buildWhatsAppUrl = (message) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;

const getMachineSearchResults = (query) => {
  const normalizedQuery = normalizeForSearch(query);
  if (!normalizedQuery) return MACHINE_SEARCH_ITEMS.slice(0, 6);

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  return MACHINE_SEARCH_ITEMS.map((item) => {
    const normalizedName = normalizeForSearch(item.nome);
    const normalizedCategory = normalizeForSearch(item.categoria);
    const normalizedTerms = (item.termos || []).map((term) =>
      normalizeForSearch(term),
    );
    const searchableFields = [
      normalizedName,
      normalizedCategory,
      ...normalizedTerms,
    ];

    let score = 0;
    tokens.forEach((token) => {
      if (normalizedName.startsWith(token)) score += 5;
      if (normalizedName.includes(token)) score += 4;
      if (normalizedCategory.includes(token)) score += 2;
      if (normalizedTerms.some((term) => term.includes(token))) score += 1;
    });

    if (
      tokens.length &&
      tokens.every((token) =>
        searchableFields.some((field) => field.includes(token)),
      )
    ) {
      score += 2;
    }

    return { item, score };
  })
    .filter(({ score }) => score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || a.item.nome.localeCompare(b.item.nome, 'pt-BR'),
    )
    .slice(0, MAX_MACHINE_SEARCH_RESULTS)
    .map(({ item }) => item);
};

const submitMachineSearch = (term, selectedItem = null) => {
  const clean = term.trim();
  if (!clean) return;

  const exactMatch =
    selectedItem ||
    MACHINE_SEARCH_ITEMS.find(
      (item) =>
        normalizeForSearch(item.nome) === normalizeForSearch(clean) ||
        normalizeForSearch(item.categoria) === normalizeForSearch(clean),
    ) ||
    getMachineSearchResults(clean)[0];

  if (exactMatch?.url) {
    window.location.href = exactMatch.url;
    return;
  }

  window.location.href = `${PORTFOLIO_PAGE}?categoria=${encodeURIComponent(clean)}`;
};

const initMachineAutocomplete = ({ input, button, onSubmit }) => {
  if (!input) return;
  const field = input.closest('.campo');
  if (!field) return;

  input.setAttribute('autocomplete', 'off');

  const dropdown = document.createElement('div');
  dropdown.className = 'autocomplete-lista';
  dropdown.hidden = true;
  dropdown.setAttribute('role', 'listbox');
  field.appendChild(dropdown);

  let results = [];
  let activeIndex = -1;

  const closeDropdown = () => {
    dropdown.hidden = true;
    field.classList.remove('autocomplete-aberto');
    activeIndex = -1;
  };

  const highlightActive = () => {
    const options = Array.from(dropdown.querySelectorAll('.autocomplete-item'));
    options.forEach((option, index) => {
      option.classList.toggle('ativo', index === activeIndex);
    });
  };

  const selectOption = (item, submit = false) => {
    input.value = item.nome;
    closeDropdown();
    if (submit) onSubmit?.(item.nome, item);
  };

  const renderDropdown = (query = input.value) => {
    results = getMachineSearchResults(query);
    activeIndex = -1;
    dropdown.innerHTML = '';

    if (!results.length) {
      if (!query.trim()) {
        closeDropdown();
        return;
      }
      const empty = document.createElement('p');
      empty.className = 'autocomplete-vazio';
      empty.textContent = 'Nenhuma máquina encontrada.';
      dropdown.appendChild(empty);
      dropdown.hidden = false;
      field.classList.add('autocomplete-aberto');
      return;
    }

    const fragment = document.createDocumentFragment();
    results.forEach((item) => {
      const option = document.createElement('div');
      option.className = 'autocomplete-item';
      option.setAttribute('role', 'option');
      option.setAttribute('tabindex', '-1');

      const name = document.createElement('span');
      name.className = 'autocomplete-nome';
      name.textContent = item.nome;

      const category = document.createElement('span');
      category.className = 'autocomplete-categoria';
      category.textContent = item.categoria;

      option.appendChild(name);
      option.appendChild(category);

      option.addEventListener('mousedown', (event) => {
        event.preventDefault();
      });
      option.addEventListener('click', () => {
        selectOption(item, true);
      });

      fragment.appendChild(option);
    });

    dropdown.appendChild(fragment);
    dropdown.hidden = false;
    field.classList.add('autocomplete-aberto');
  };

  const submitCurrentValue = () => {
    const chosenItem = activeIndex >= 0 ? results[activeIndex] : null;
    const chosenValue = chosenItem ? chosenItem.nome : input.value;
    if (!chosenValue.trim()) return;
    onSubmit?.(chosenValue, chosenItem);
    closeDropdown();
  };

  input.addEventListener('focus', () => {
    renderDropdown(input.value);
  });

  input.addEventListener('input', () => {
    renderDropdown(input.value);
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      if (dropdown.hidden) renderDropdown(input.value);
      if (!results.length) return;
      event.preventDefault();
      activeIndex = activeIndex < results.length - 1 ? activeIndex + 1 : 0;
      highlightActive();
      return;
    }

    if (event.key === 'ArrowUp') {
      if (!results.length) return;
      event.preventDefault();
      activeIndex = activeIndex > 0 ? activeIndex - 1 : results.length - 1;
      highlightActive();
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      submitCurrentValue();
      return;
    }

    if (event.key === 'Escape') {
      closeDropdown();
    }
  });

  button?.addEventListener('click', submitCurrentValue);

  document.addEventListener('click', (event) => {
    if (!field.contains(event.target)) closeDropdown();
  });
};

const setupAtroxContent = () => {
  document.title = 'Atrox Máquinas | Máquinas e Equipamentos Industriais';
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute(
      'content',
      'Atrox Máquinas: soluções industriais para corte, dobra, perfilação e prensas. Atendimento comercial especializado para todo o Brasil.',
    );
  }

  const nav = document.querySelector('header nav');
  if (nav) {
    const logo = nav.querySelector('.logo img');
    if (logo) logo.alt = 'Atrox Máquinas';

    const portal = nav.querySelector('.menumobile .portal');
    if (portal) {
      portal.textContent = 'CHAMAR NO WHATSAPP';
      portal.href = '#';
    }

    const searchInput = nav.querySelector('.menubusca input');
    if (searchInput) {
      searchInput.placeholder =
        'Ex: Preciso de uma dobradeira para chapas de até 1/4"';
      searchInput.setAttribute('aria-label', 'Informar necessidade de máquina');
    }

    const searchButton = nav.querySelector('.menubusca button');
    if (searchButton) searchButton.textContent = 'Buscar';
  }

  const hero = document.querySelector('#home.hero');
  if (hero) {
    const heroItems = Array.from(hero.querySelectorAll('.slide .item'));
    heroItems.forEach((item, index) => {
      const data = HERO_FALLBACK[index % HERO_FALLBACK.length];
      item.setAttribute('data-bg', data.capa);
      item.setAttribute('data-cidade', data.cidade);
      item.setAttribute('data-nome', data.nome);
      item.setAttribute('data-tamanho', data.tamanho);
      item.setAttribute('data-link', '#');
      const name = item.querySelector('p');
      if (name) name.textContent = data.nome;
    });

    const primaryCta = hero.querySelector(
      '.texto .cta-hero-orcamento, .texto a.vermelho',
    );
    if (primaryCta) {
      primaryCta.href = '#';
      primaryCta.childNodes[0].textContent = 'Solicitar orçamento ';
    }
  }

  const pesquisaInput = document.querySelector('#pesquisa input');
  if (pesquisaInput)
    pesquisaInput.placeholder =
      'Ex: Preciso de uma guilhotina para corte de chapas';

  const machineCta = document.querySelector(
    '#empreendimentos .texto a.vermelho',
  );
  if (machineCta) {
    machineCta.href = '#';
    machineCta.childNodes[0].textContent = 'Ver portfólio de máquinas ';
  }
  const formButton = document.querySelector('#contato button.vermelho');
  if (formButton) formButton.childNodes[0].textContent = 'Solicitar orçamento ';
};

const initNav = () => {
  const nav = document.querySelector('header nav');
  if (!nav) return;

  const buscaButton = nav.querySelector('button.busca');
  const buscaLabel = nav.querySelector('.botoes a');
  const menuButton = nav.querySelector('button.menu');
  const buscaOverlay = nav.querySelector('.menubusca');
  const menuOverlay = nav.querySelector('.menumobile');
  const buscaInput = buscaOverlay?.querySelector('input');
  const buscaAction = buscaOverlay?.querySelector('button');

  const ensureScrollEnabled = () => {
    document.body.style.setProperty('overflow', 'auto', 'important');
    document.documentElement.style.setProperty('overflow', 'auto', 'important');
  };

  const setOverlayScrollBehavior = (overlayOpen) => {
    if (overlayOpen) {
      document.body.style.setProperty('scroll-behavior', 'auto', 'important');
      document.documentElement.style.setProperty(
        'scroll-behavior',
        'auto',
        'important',
      );
      return;
    }
    document.body.style.removeProperty('scroll-behavior');
    document.documentElement.style.removeProperty('scroll-behavior');
  };

  const closeOverlays = () => {
    if (buscaOverlay) buscaOverlay.hidden = true;
    if (menuOverlay) menuOverlay.hidden = true;
    if (menuButton) menuButton.classList.remove('ativo');
    ensureScrollEnabled();
    setOverlayScrollBehavior(false);
  };

  const toggleBusca = () => {
    if (!buscaOverlay) return;
    const nextState = buscaOverlay.hidden;
    closeOverlays();
    buscaOverlay.hidden = !nextState;
    ensureScrollEnabled();
    setOverlayScrollBehavior(nextState);
    if (nextState && buscaInput) buscaInput.focus();
  };

  const toggleMenu = () => {
    if (!menuOverlay || !menuButton) return;
    const nextState = menuOverlay.hidden;
    closeOverlays();
    menuOverlay.hidden = !nextState;
    menuButton.classList.toggle('ativo', nextState);
    ensureScrollEnabled();
    setOverlayScrollBehavior(nextState);
  };

  const triggerBusca = (event) => {
    event?.preventDefault();
    toggleBusca();
  };

  if (buscaLabel && !buscaLabel.getAttribute('href')) {
    buscaLabel.setAttribute('href', '#');
  }

  buscaButton?.addEventListener('click', toggleBusca);
  buscaLabel?.addEventListener('click', triggerBusca);
  menuButton?.addEventListener('click', toggleMenu);

  buscaOverlay?.addEventListener('click', (event) => {
    if (event.target === buscaOverlay) closeOverlays();
  });

  menuOverlay?.addEventListener('click', (event) => {
    if (event.target === menuOverlay) closeOverlays();
  });

  const forwardWheelToPage = (event) => {
    if (event.deltaY === 0 && event.deltaX === 0) return;

    const autocompleteList = event.target.closest('.autocomplete-lista');
    if (autocompleteList) {
      const canScrollList =
        autocompleteList.scrollHeight > autocompleteList.clientHeight;
      if (canScrollList) {
        const atTop = autocompleteList.scrollTop <= 0;
        const atBottom =
          autocompleteList.scrollTop + autocompleteList.clientHeight >=
          autocompleteList.scrollHeight - 1;
        const scrollingUp = event.deltaY < 0;
        const scrollingDown = event.deltaY > 0;

        if ((scrollingUp && !atTop) || (scrollingDown && !atBottom)) {
          return;
        }
      }
    }

    event.preventDefault();
    const maxDelta = Math.max(Math.abs(event.deltaY), Math.abs(event.deltaX));
    const pixelFactor = event.deltaMode === 0 && maxDelta < 4 ? 24 : 1;
    const factor =
      event.deltaMode === 1
        ? 16
        : event.deltaMode === 2
          ? window.innerHeight
          : pixelFactor;
    window.scrollBy({
      top: event.deltaY * factor,
      left: event.deltaX * factor,
      behavior: 'auto',
    });
  };

  buscaOverlay?.addEventListener('wheel', forwardWheelToPage, {
    passive: false,
  });
  menuOverlay?.addEventListener('wheel', forwardWheelToPage, {
    passive: false,
  });

  menuOverlay?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeOverlays);
  });

  initMachineAutocomplete({
    input: buscaInput,
    button: buscaAction,
    onSubmit: (term, selectedItem) => {
      submitMachineSearch(term, selectedItem);
      if (buscaInput) buscaInput.value = '';
      closeOverlays();
    },
  });
};

const initHero = () => {
  const section = document.querySelector('#home.hero');
  if (!section) return;

  const items = Array.from(section.querySelectorAll('.slide .item'));
  const progressBars = Array.from(
    section.querySelectorAll('.slide .item .linha span'),
  );
  const cityElement = section.querySelector('.texto .tag p');
  const titleElement = section.querySelector('.texto h1');
  const sizeElement = section.querySelector('.texto .tamanho p');
  const buttonElement = section.querySelector(
    '.texto .cta-hero-orcamento, .texto a.vermelho',
  );
  const backgroundElement = section.querySelector('.fundo .capa');
  let transitionBackgroundElement = null;
  if (backgroundElement?.parentElement) {
    transitionBackgroundElement = document.createElement('div');
    transitionBackgroundElement.className = 'capa transicao';
    backgroundElement.parentElement.appendChild(transitionBackgroundElement);
  }
  if (!items.length) return;

  let current = Math.max(
    items.findIndex((item) => item.classList.contains('ativo')),
    0,
  );
  let animating = false;
  let progress = 0;
  let progressTimer = null;
  let slideTimer = null;

  const readSlide = (item, index) => ({
    capa:
      item.getAttribute('data-bg') ||
      HERO_FALLBACK[index]?.capa ||
      HERO_FALLBACK[0].capa,
    cidade:
      item.getAttribute('data-cidade') || HERO_FALLBACK[index]?.cidade || '',
    nome:
      item.getAttribute('data-nome') ||
      item.querySelector('p')?.textContent?.trim() ||
      HERO_FALLBACK[index]?.nome ||
      '',
    tamanho:
      item.getAttribute('data-tamanho') || HERO_FALLBACK[index]?.tamanho || '',
    link:
      item.getAttribute('data-link') ||
      HERO_FALLBACK[index]?.link ||
      '#',
  });

  const setSlideData = (data, animateBackground = true) => {
    if (cityElement) cityElement.textContent = data.cidade;
    if (titleElement) titleElement.textContent = data.nome;
    if (sizeElement) sizeElement.textContent = data.tamanho;
    if (buttonElement) buttonElement.setAttribute('href', data.link);
    if (backgroundElement) {
      const nextBackground = `url(${data.capa})`;
      const currentDataBg = backgroundElement.getAttribute('data-bg');
      const currentBackground =
        backgroundElement.style.backgroundImage ||
        (currentDataBg ? `url(${currentDataBg})` : '');
      const hasChanged = currentBackground !== nextBackground;

      if (
        animateBackground &&
        hasChanged &&
        transitionBackgroundElement &&
        currentBackground
      ) {
        transitionBackgroundElement.style.backgroundImage = currentBackground;
        transitionBackgroundElement.classList.remove('ativa');
        void transitionBackgroundElement.offsetWidth;
        transitionBackgroundElement.classList.add('ativa');
      }

      backgroundElement.setAttribute('data-bg', data.capa);
      backgroundElement.style.backgroundImage = nextBackground;
      if (animateBackground && hasChanged) {
        backgroundElement.classList.remove('entrada-fundo');
        void backgroundElement.offsetWidth;
        backgroundElement.classList.add('entrada-fundo');
      }
    }
  };

  if (backgroundElement) {
    backgroundElement.addEventListener('animationend', () => {
      backgroundElement.classList.remove('entrada-fundo');
    });
  }
  if (transitionBackgroundElement) {
    transitionBackgroundElement.addEventListener('animationend', () => {
      transitionBackgroundElement.classList.remove('ativa');
    });
  }

  const resetProgress = () => {
    progress = 0;
    progressBars.forEach((bar) => {
      bar.style.width = '0%';
    });
    if (progressTimer) clearInterval(progressTimer);
    progressTimer = setInterval(() => {
      progress += (50 / 7000) * 100;
      if (progress >= 100) progress = 100;
      if (progressBars[current])
        progressBars[current].style.width = `${progress}%`;
    }, 50);
  };

  const activate = (index) => {
    if (animating || index === current || !items[index]) return;
    animating = true;
    current = index;
    items.forEach((item, itemIndex) => {
      item.classList.toggle('ativo', itemIndex === current);
    });
    setSlideData(readSlide(items[current], current));
    resetProgress();
    setTimeout(() => {
      animating = false;
    }, 600);
  };

  items.forEach((item, index) => {
    item.addEventListener('click', () => activate(index));
  });

  const startAuto = () => {
    if (slideTimer) clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      activate((current + 1) % items.length);
    }, 7000);
  };

  setSlideData(readSlide(items[current], current), false);
  resetProgress();
  startAuto();

  section.__updateHero = (slides) => {
    if (!Array.isArray(slides) || !slides.length) return;
    items.forEach((item, index) => {
      const data = slides[index % slides.length];
      item.setAttribute('data-bg', data.capa);
      item.setAttribute('data-cidade', data.cidade);
      item.setAttribute('data-nome', data.nome);
      item.setAttribute('data-tamanho', data.tamanho);
      item.setAttribute('data-link', data.link || '#');
      const nameElement = item.querySelector('p');
      if (nameElement) nameElement.textContent = data.nome;
      item.style.backgroundImage = `url(${data.capa})`;
    });
    current = 0;
    items.forEach((item, index) => item.classList.toggle('ativo', index === 0));
    setSlideData(slides[0], false);
    resetProgress();
    startAuto();
  };
};

const initPesquisa = () => {
  const section = document.querySelector('#pesquisa.busca');
  if (!section) return;
  const input = section.querySelector('input');
  const button = section.querySelector('button');

  initMachineAutocomplete({
    input,
    button,
    onSubmit: (term, selectedItem) => {
      submitMachineSearch(term, selectedItem);
    },
  });
};

const initEmpreendimentos = () => {
  const section = document.querySelector('#empreendimentos.empreendimentos');
  if (!section) return;

  const carousel = section.querySelector('.carrossel');
  const track = section.querySelector('.carrossel .quadros');
  const baseCards = Array.from(
    section.querySelectorAll('.carrossel .quadros .quadro'),
  );
  const prevButton = section.querySelector('.setas .esquerda');
  const nextButton = section.querySelector('.setas .direita');
  if (!carousel || !track || baseCards.length === 0) return;

  let data = [...EMPREENDIMENTOS_FALLBACK];
  let cards = [...baseCards];
  let animating = false;
  let mobile = window.innerWidth <= 1000;
  let mobileIndex = 0;
  let startIndex = 0;
  const desktopCardsCount = baseCards.length;
  const cardTemplate = baseCards[0].cloneNode(true);
  const DESKTOP_ANIMATION_MS = 450;
  const DESKTOP_ANIMATION_EASING = 'cubic-bezier(0.4, 0, 0.2, 1)';
  const DESKTOP_ANIMATION_FALLBACK_MS = 900;
  const MOBILE_COOLDOWN_MS = 500;

  const clearDesktopTrackState = () => {
    carousel.querySelectorAll('.quadros-clone-saida').forEach((clone) => {
      clone.remove();
    });
    track.style.transition = '';
    track.style.transform = '';
    track.style.position = '';
    track.style.zIndex = '';
    if (typeof track.getAnimations === 'function') {
      track.getAnimations().forEach((animation) => animation.cancel());
    }
  };

  const normalizeDataIndex = (value) => {
    if (!data.length) return 0;
    const mod = value % data.length;
    return mod < 0 ? mod + data.length : mod;
  };

  const rebuildCardsForViewport = () => {
    if (!data.length) return;

    const targetCount = mobile ? data.length : Math.min(desktopCardsCount, data.length);
    while (track.children.length > targetCount) {
      track.lastElementChild?.remove();
    }
    while (track.children.length < targetCount) {
      track.appendChild(cardTemplate.cloneNode(true));
    }

    cards = Array.from(track.querySelectorAll('.quadro'));
    if (!cards.length) return;

    mobileIndex = Math.min(mobileIndex, cards.length - 1);
  };

  const stepStartIndex = (direction) => {
    if (!data.length) return;
    startIndex = normalizeDataIndex(startIndex + (direction === 'next' ? 1 : -1));
  };

  const getDesktopShift = () => {
    const firstCard = cards[0];
    if (!firstCard) return 72;

    const styles = window.getComputedStyle(track);
    const gapRaw =
      styles.columnGap && styles.columnGap !== 'normal'
        ? styles.columnGap
        : styles.gap;
    const gap = Number.parseFloat(gapRaw || '') || 20;
    const width = firstCard.getBoundingClientRect().width;
    return Math.round(width + gap);
  };

  const applyCard = (card, item, index) => {
    card.setAttribute('data-index', String(index));
    card.setAttribute('data-bg', item.capa);
    card.style.backgroundImage = `url(${item.capa})`;

    const info = card.querySelector('.informacoes');
    if (!info) return;

    const status = info.querySelector('.status');
    if (status) status.remove();
    let title = info.querySelector('h3');
    let size = info.querySelector('.tamanho');

    if (!title) {
      title = document.createElement('h3');
      info.appendChild(title);
    }

    if (!size) {
      size = document.createElement('p');
      size.className = 'tamanho';
      info.appendChild(size);
    }

    title.textContent = item.nome;
    size.textContent = item.tamanho || '';
    size.style.display = item.tamanho ? '' : 'none';

    card.onclick = () => {
      window.location.href = `${PORTFOLIO_PAGE}?categoria=${encodeURIComponent(item.nome)}`;
    };
  };

  const render = () => {
    if (!data.length) return;
    cards.forEach((card, index) => {
      const item = data[normalizeDataIndex(startIndex + index)];
      applyCard(card, item, index);
    });
  };

  const scrollToMobileCard = (behavior = 'smooth') => {
    const target = cards[mobileIndex];
    if (!target || !track) return;

    // Mantem o scroll apenas horizontal no carrossel e evita deslocar a pagina.
    track.scrollTo({
      left: target.offsetLeft,
      behavior,
    });
  };

  const setDisabled = (value) => {
    if (prevButton) prevButton.disabled = value;
    if (nextButton) nextButton.disabled = value;
  };

  const animateDesktopTransition = (direction) => {
    const step = getDesktopShift();
    const exitOffset = direction === 'next' ? -step : step;
    const enterOffset = -exitOffset;
    let done = false;
    let onIncomingEnd = null;
    let onOutgoingEnd = null;
    let outgoingTrack = null;
    let finishedParts = 0;

    clearDesktopTrackState();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stepStartIndex(direction);
      render();
      animating = false;
      setDisabled(false);
      return;
    }

    outgoingTrack = track.cloneNode(true);
    outgoingTrack.classList.add('quadros-clone-saida');
    outgoingTrack.style.position = 'absolute';
    outgoingTrack.style.top = `${track.offsetTop}px`;
    outgoingTrack.style.left = `${track.offsetLeft}px`;
    outgoingTrack.style.width = `${track.offsetWidth}px`;
    outgoingTrack.style.height = `${track.offsetHeight}px`;
    outgoingTrack.style.margin = '0';
    outgoingTrack.style.pointerEvents = 'none';
    outgoingTrack.style.zIndex = '2';
    outgoingTrack.style.transform = 'translate3d(0, 0, 0)';
    carousel.appendChild(outgoingTrack);

    stepStartIndex(direction);
    render();

    track.style.position = 'relative';
    track.style.zIndex = '1';
    track.style.transform = `translate3d(${enterOffset}px, 0, 0)`;
    // Aplica a posicao inicial antes de iniciar a animacao.
    void track.offsetWidth;

    const finish = () => {
      if (done) return;
      done = true;
      window.clearTimeout(fallbackId);
      if (onIncomingEnd) {
        track.removeEventListener('transitionend', onIncomingEnd);
      }
      if (onOutgoingEnd && outgoingTrack) {
        outgoingTrack.removeEventListener('transitionend', onOutgoingEnd);
      }
      track.style.transition = '';
      track.style.transform = '';
      track.style.position = '';
      track.style.zIndex = '';
      if (outgoingTrack?.parentElement) {
        outgoingTrack.remove();
      }

      animating = false;
      setDisabled(false);
    };

    const markPartDone = () => {
      finishedParts += 1;
      if (finishedParts >= 2) finish();
    };

    onIncomingEnd = (event) => {
      if (event.target !== track || event.propertyName !== 'transform') return;
      markPartDone();
    };

    onOutgoingEnd = (event) => {
      if (
        event.target !== outgoingTrack ||
        event.propertyName !== 'transform'
      )
        return;
      markPartDone();
    };

    track.addEventListener('transitionend', onIncomingEnd);
    outgoingTrack.addEventListener('transitionend', onOutgoingEnd);

    const transitionValue = `transform ${DESKTOP_ANIMATION_MS}ms ${DESKTOP_ANIMATION_EASING}`;
    track.style.transition = transitionValue;
    outgoingTrack.style.transition = transitionValue;

    const fallbackId = window.setTimeout(
      finish,
      Math.max(DESKTOP_ANIMATION_MS + 260, DESKTOP_ANIMATION_FALLBACK_MS),
    );

    window.requestAnimationFrame(() => {
      track.style.transform = 'translate3d(0, 0, 0)';
      outgoingTrack.style.transform = `translate3d(${exitOffset}px, 0, 0)`;
    });
  };

  const goNext = () => {
    if (animating || data.length === 0) return;
    animating = true;
    setDisabled(true);

    if (mobile) {
      mobileIndex = (mobileIndex + 1) % cards.length;
      scrollToMobileCard('smooth');

      window.setTimeout(() => {
        animating = false;
        setDisabled(false);
      }, MOBILE_COOLDOWN_MS);
      return;
    }

    animateDesktopTransition('next');
  };

  const goPrev = () => {
    if (animating || data.length === 0) return;
    animating = true;
    setDisabled(true);

    if (mobile) {
      mobileIndex = mobileIndex === 0 ? cards.length - 1 : mobileIndex - 1;
      scrollToMobileCard('smooth');

      window.setTimeout(() => {
        animating = false;
        setDisabled(false);
      }, MOBILE_COOLDOWN_MS);
      return;
    }

    animateDesktopTransition('prev');
  };

  const onResize = () => {
    const wasMobile = mobile;
    mobile = window.innerWidth <= 1000;
    if (mobile) clearDesktopTrackState();

    if (wasMobile !== mobile) {
      mobileIndex = 0;
      startIndex = 0;
      rebuildCardsForViewport();
      render();
      if (mobile) scrollToMobileCard('auto');
    }
  };

  rebuildCardsForViewport();
  render();
  window.addEventListener('resize', onResize);
  prevButton?.addEventListener('click', goPrev);
  nextButton?.addEventListener('click', goNext);

  section.__updateEmpreendimentos = (items) => {
    if (!Array.isArray(items) || !items.length) return;
    data = [...items];
    mobileIndex = 0;
    startIndex = 0;
    clearDesktopTrackState();
    rebuildCardsForViewport();
    render();
    if (mobile) scrollToMobileCard('auto');
  };
};

const initSetores = () => {
  const section = document.querySelector('#setores.setores');
  if (!section) return;

  const track = section.querySelector('.setores-track');
  const prevButton = section.querySelector('.controles .controle.prev');
  const nextButton = section.querySelector('.controles .controle.next');
  if (!track || !prevButton || !nextButton) return;

  const getStep = () => {
    const firstCard = track.querySelector('.setor-card');
    if (!firstCard) return track.clientWidth;
    const style = window.getComputedStyle(track);
    const gap =
      parseFloat(style.columnGap || style.gap || '0') ||
      parseFloat(style.rowGap || '0') ||
      0;
    return firstCard.getBoundingClientRect().width + gap;
  };

  const updateControlsState = () => {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const scrollLeft = Math.max(0, track.scrollLeft);
    const atStart = scrollLeft <= 4;
    const atEnd = scrollLeft >= maxScroll - 4 || maxScroll <= 0;
    prevButton.disabled = atStart;
    nextButton.disabled = atEnd;
  };

  const moveTrack = (direction) => {
    track.scrollBy({
      left: direction * getStep(),
      behavior: 'smooth',
    });
  };

  prevButton.addEventListener('click', () => moveTrack(-1));
  nextButton.addEventListener('click', () => moveTrack(1));
  track.addEventListener('scroll', updateControlsState, { passive: true });
  window.addEventListener('resize', updateControlsState);
  updateControlsState();
};

const formatPhone = (value) => {
  let clean = value.replace(/\D/g, '');
  if (clean.length > 11) clean = clean.slice(0, 11);
  if (clean.length <= 10)
    return clean.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
  return clean.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1) $2-$3');
};

const formatName = (value) =>
  value
    .toLowerCase()
    .split(' ')
    .map((part) =>
      part.length <= 2 ? part : part.charAt(0).toUpperCase() + part.slice(1),
    )
    .join(' ');

const initCampos = () => {
  const campos = document.querySelectorAll('#contato .campo');
  campos.forEach((campo) => {
    const input = campo.querySelector('input, textarea');
    const label = campo.querySelector('label');
    if (!input || !label) return;

    const labelText = label.textContent.toLowerCase();
    const mask = labelText.includes('celular')
      ? 'celular'
      : labelText.includes('nome')
        ? 'nome'
        : null;

    const updateState = () => {
      campo.classList.toggle(
        'preenchido',
        document.activeElement === input || Boolean(input.value),
      );
    };

    input.addEventListener('focus', updateState);
    input.addEventListener('blur', updateState);
    input.addEventListener('input', () => {
      if (mask === 'celular') input.value = formatPhone(input.value);
      if (mask === 'nome') input.value = formatName(input.value);
      updateState();
    });

    updateState();
  });
};

const createSelectOptionsList = (options, currentValue) => {
  const panel = document.createElement('div');
  panel.className = 'opcoes';
  const list = document.createElement('div');
  list.className = 'lista';
  options.forEach((option) => {
    const optionElement = document.createElement('div');
    optionElement.className = 'opcao';
    if (option === currentValue) optionElement.classList.add('ativa');

    const text = document.createElement('p');
    text.textContent = option;
    optionElement.appendChild(text);
    list.appendChild(optionElement);
  });

  panel.appendChild(list);
  return panel;
};

const initSeletores = () => {
  const selects = Array.from(
    document.querySelectorAll('#contato .camposeletor'),
  );
  const optionsByIndex = [
    { options: CONTACT_ESTADOS, placeholder: 'Selecione o estado/região' },
    { options: CONTACT_LINHAS, placeholder: 'Selecione a linha de máquina' },
  ];

  const closeAll = () => {
    selects.forEach((select) => {
      select.classList.remove('aberto');
      const trigger = select.querySelector('.campo');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      const panel = select.querySelector('.opcoes');
      if (panel) panel.remove();
    });
  };

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.camposeletor')) closeAll();
  });

  selects.forEach((select, index) => {
    const trigger = select.querySelector('.campo');
    const valueBox = select.querySelector('.valor');
    const config = optionsByIndex[index] || {
      options: [],
      placeholder: 'Selecione uma opção',
    };
    const options = config.options;
    const placeholder = config.placeholder;
    let selected = '';

    const syncVisual = () => {
      select.dataset.selected = selected;
      select.classList.toggle('preenchido', Boolean(selected));
      if (!valueBox) return;
      valueBox.textContent = '';
      const p = document.createElement('p');
      if (!selected) {
        p.className = 'placeholder';
        p.textContent = placeholder;
      } else {
        p.textContent = selected;
      }
      valueBox.appendChild(p);
    };

    const open = () => {
      closeAll();
      select.classList.add('aberto');
      trigger?.setAttribute('aria-expanded', 'true');
      const panel = createSelectOptionsList(options, selected);
      panel.querySelectorAll('.opcao').forEach((optionElement, optionIndex) => {
        optionElement.addEventListener('click', () => {
          selected = options[optionIndex];
          syncVisual();
          select.classList.remove('erro');
          closeAll();
          select.dispatchEvent(
            new CustomEvent('seletor:change', {
              bubbles: true,
              detail: { value: selected },
            }),
          );
        });
      });
      select.appendChild(panel);
    };

    trigger?.addEventListener('click', (event) => {
      event.stopPropagation();
      if (select.classList.contains('aberto')) closeAll();
      else open();
    });

    trigger?.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (select.classList.contains('aberto')) closeAll();
        else open();
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        closeAll();
      }
    });

    select.__reset = () => {
      selected = '';
      syncVisual();
    };

    syncVisual();
  });
};

const initFormulario = () => {
  const section = document.querySelector('#contato.formulario');
  if (!section) return;
  const form = section.querySelector('form');
  const submitButton = form?.querySelector('button.vermelho, button.azul');
  if (!form || !submitButton) return;

  initCampos();
  initSeletores();

  const feedback = section.querySelector('.mensagem-form');
  const estadoSelect = section.querySelector('.camposeletor[data-select="estado"]');
  const linhaSelect = section.querySelector(
    '.camposeletor[data-select="linha-maquina"]',
  );

  const showFeedback = (message, type = '') => {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.classList.remove('erro', 'sucesso');
    if (type) feedback.classList.add(type);
  };

  const clearErrors = () => {
    section
      .querySelectorAll('.campo.erro, .camposeletor.erro')
      .forEach((element) => element.classList.remove('erro'));
  };

  form.querySelectorAll('input, textarea').forEach((field) => {
    field.addEventListener('input', () => {
      field.closest('.campo')?.classList.remove('erro');
      showFeedback('');
    });
  });

  section.querySelectorAll('.camposeletor').forEach((select) => {
    select.addEventListener('seletor:change', () => {
      select.classList.remove('erro');
      showFeedback('');
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    showFeedback('');

    if (!form.checkValidity()) {
      form.reportValidity();
      form.querySelectorAll('input:invalid, textarea:invalid').forEach((field) => {
        field.closest('.campo')?.classList.add('erro');
      });
      showFeedback('Preencha os campos obrigatórios para continuar.', 'erro');
      return;
    }

    const estado = estadoSelect?.dataset.selected || '';
    const linhaMaquina = linhaSelect?.dataset.selected || '';
    if (!estado || !linhaMaquina) {
      if (!estado) estadoSelect?.classList.add('erro');
      if (!linhaMaquina) linhaSelect?.classList.add('erro');
      showFeedback(
        'Selecione Estado/Região e Linha de máquina para enviar o formulário.',
        'erro',
      );
      return;
    }

    submitButton.disabled = true;
    submitButton.style.opacity = '0.6';

    const nome = form.querySelector('#contato-nome')?.value.trim() || '';
    const email = form.querySelector('#contato-email')?.value.trim() || '';
    const celular = form.querySelector('#contato-celular')?.value.trim() || '';
    const observacoes =
      form.querySelector('#contato-observacoes')?.value.trim() || '-';

    const whatsappMessage = [
      'Olá! Quero solicitar um orçamento com o comercial da Atrox.',
      '',
      `Nome: ${nome}`,
      `E-mail: ${email}`,
      `Celular: ${celular}`,
      `Estado/Região: ${estado}`,
      `Linha de máquina: ${linhaMaquina}`,
      `Observações: ${observacoes}`,
    ].join('\n');

    window.open(
      buildWhatsAppUrl(whatsappMessage),
      '_blank',
      'noopener,noreferrer',
    );

    form.reset();
    section
      .querySelectorAll('.campo.preenchido')
      .forEach((campo) => campo.classList.remove('preenchido'));
    section.querySelectorAll('.camposeletor').forEach((select) => {
      if (typeof select.__reset === 'function') select.__reset();
    });

    submitButton.disabled = false;
    submitButton.style.opacity = '';
    showFeedback(
      'Dados enviados. Abrimos o WhatsApp com a mensagem pronta para envio.',
      'sucesso',
    );
  });
};

const hydrateFromStatic = () => {
  const hero = document.querySelector('#home.hero');
  const empre = document.querySelector('#empreendimentos.empreendimentos');
  if (hero?.__updateHero) hero.__updateHero(HERO_FALLBACK);
  if (empre?.__updateEmpreendimentos)
    empre.__updateEmpreendimentos(EMPREENDIMENTOS_FALLBACK);
};

document.addEventListener('DOMContentLoaded', () => {
  setupAtroxContent();
  applyDataBackgrounds();
  initNav();
  initHero();
  initPesquisa();
  initEmpreendimentos();
  initSetores();
  initFormulario();
  hydrateFromStatic();
});
