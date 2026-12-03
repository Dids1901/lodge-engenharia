import { projetos, historico } from './db.js';
import { carregarHeader, carregarFooter, paginaAtual, CONTATO } from './components.js';

const IMG_BASE = 'assets/img/';
const IMG_PLACEHOLDER = IMG_BASE + 'placeholder.svg';

document.addEventListener('DOMContentLoaded', () => {
    carregarHeader();
    carregarFooter();

    const paginas = {
        home: initPageHome,
        projects: initPageProjects,
        bio: initPageBio,
        detalhe: initPageDetalhe,
    };
    paginas[paginaAtual()]?.();
});

/* =========================================
   UTILITÁRIOS
   ========================================= */

function definirCabecalho(titulo, subtitulo) {
    const title = document.getElementById('page-title');
    const subtitle = document.getElementById('page-subtitle');
    if (title) title.textContent = titulo;
    if (subtitle) subtitle.textContent = subtitulo;
}

/** Cria um <img> que troca para o placeholder se o arquivo não existir. */
function criarImagem(arquivo, alt, { lazy = true } = {}) {
    const img = document.createElement('img');
    img.alt = alt;
    if (lazy) img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', () => {
        if (!img.src.endsWith('placeholder.svg')) {
            img.src = IMG_PLACEHOLDER;
            img.classList.add('img-placeholder');
        }
    }, { once: true });
    img.src = arquivo ? IMG_BASE + arquivo : IMG_PLACEHOLDER;
    return img;
}

function criarCardProjeto(proj) {
    const card = document.createElement('a');
    card.className = 'projeto-card';
    card.href = `detalhe.html?id=${encodeURIComponent(proj.id)}`;
    card.setAttribute('aria-label', `${proj.titulo} - ${proj.servico}`);

    card.appendChild(criarImagem(proj.imgCapa, proj.titulo));
    card.insertAdjacentHTML('beforeend', `
        <div class="projeto-legenda">
            <span class="projeto-tag">${proj.categoria}</span>
            <h3>${proj.titulo}</h3>
        </div>
        <div class="projeto-overlay" aria-hidden="true">
            <p><i class="fas fa-hammer"></i> ${proj.servico}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${proj.localizacao}</p>
            <span class="btn-lodge">VER DETALHES <i class="fas fa-arrow-right"></i></span>
        </div>
    `);
    return card;
}

/* =========================================
   HOME
   ========================================= */

function initPageHome() {
    iniciarContadores();
    inicializarGaleria('home-carrossel-wrapper', { limite: 8 });
}

function iniciarContadores() {
    const statsSection = document.getElementById('company-stats');
    if (!statsSection) return;

    const numeros = statsSection.querySelectorAll('.stat-number');
    const semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const escrever = (span, valor) => {
        span.textContent = (span.dataset.prefix || '') + valor + (span.dataset.suffix || '');
    };

    if (semAnimacao) {
        numeros.forEach(span => escrever(span, span.dataset.target));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        if (!entries.some(e => e.isIntersecting)) return;
        obs.disconnect();
        numeros.forEach(span => {
            const alvo = parseInt(span.dataset.target, 10);
            const duracao = 2000;
            let inicio = null;
            const passo = (t) => {
                if (!inicio) inicio = t;
                const progresso = Math.min((t - inicio) / duracao, 1);
                const suavizado = 1 - Math.pow(1 - progresso, 3); // ease-out
                escrever(span, Math.round(suavizado * alvo));
                if (progresso < 1) requestAnimationFrame(passo);
            };
            requestAnimationFrame(passo);
        });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
}

/* =========================================
   GALERIA (HOME E OBRAS)
   ========================================= */

/**
 * @param {string} wrapperId  container onde os cards serão renderizados
 * @param {object} opcoes
 * @param {number|null} opcoes.limite   máximo de cards (null = todos)
 * @param {boolean} opcoes.sincronizarUrl  guarda o filtro em ?categoria= (para o "voltar" funcionar)
 */
function inicializarGaleria(wrapperId, { limite = null, sincronizarUrl = false } = {}) {
    const wrapper = document.getElementById(wrapperId);
    const filtrosContainer = document.getElementById('filtros-categoria');
    if (!wrapper) return;

    const contagem = projetos.reduce((acc, p) => {
        acc[p.categoria] = (acc[p.categoria] || 0) + 1;
        return acc;
    }, {});
    const categorias = ['Todos', ...Object.keys(contagem).sort((a, b) => contagem[b] - contagem[a])];

    let categoriaInicial = 'Todos';
    if (sincronizarUrl) {
        const daUrl = new URLSearchParams(location.search).get('categoria');
        if (daUrl && categorias.includes(daUrl)) categoriaInicial = daUrl;
    }

    if (filtrosContainer) {
        filtrosContainer.innerHTML = '';
        filtrosContainer.setAttribute('role', 'group');
        filtrosContainer.setAttribute('aria-label', 'Filtrar obras por categoria');

        categorias.forEach(cat => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn-filtro';
            btn.dataset.categoria = cat;
            const total = cat === 'Todos' ? projetos.length : contagem[cat];
            btn.innerHTML = `${cat} <span class="filtro-contagem">${total}</span>`;
            btn.addEventListener('click', () => selecionar(cat));
            filtrosContainer.appendChild(btn);
        });
    }

    let timeoutFade;

    function selecionar(cat) {
        filtrosContainer?.querySelectorAll('.btn-filtro').forEach(b => {
            const ativo = b.dataset.categoria === cat;
            b.classList.toggle('ativo', ativo);
            b.setAttribute('aria-pressed', String(ativo));
        });

        if (sincronizarUrl) {
            const url = new URL(location.href);
            if (cat === 'Todos') url.searchParams.delete('categoria');
            else url.searchParams.set('categoria', cat);
            history.replaceState(null, '', url);
        }

        renderizar(cat);
    }

    function renderizar(cat) {
        clearTimeout(timeoutFade);
        wrapper.classList.add('trocando');

        timeoutFade = setTimeout(() => {
            let lista = cat === 'Todos' ? projetos : projetos.filter(p => p.categoria === cat);
            if (limite) lista = lista.slice(0, limite);

            wrapper.replaceChildren();
            if (lista.length === 0) {
                wrapper.innerHTML = '<p class="galeria-vazia">Nenhum projeto encontrado nesta categoria.</p>';
            } else {
                lista.forEach(p => wrapper.appendChild(criarCardProjeto(p)));
            }
            wrapper.classList.remove('trocando');
        }, wrapper.childElementCount ? 250 : 0);
    }

    selecionar(categoriaInicial);
}

/* =========================================
   PÁGINA DE OBRAS
   ========================================= */

function initPageProjects() {
    definirCabecalho('PORTFÓLIO DE OBRAS', 'Conheça a excelência por trás de cada empreendimento.');
    inicializarGaleria('projects-grid-wrapper', { sincronizarUrl: true });
    renderizarHistorico();
}

/** Lista das demais obras executadas (sem galeria de fotos). */
function renderizarHistorico() {
    const lista = document.getElementById('historico-obras');
    if (!lista) return;
    lista.innerHTML = historico.map(h => `
        <li class="historico-item">
            <h3>${h.cliente}</h3>
            <ul>${h.obras.map(o => `<li>${o}</li>`).join('')}</ul>
        </li>`).join('');
}

/* =========================================
   PÁGINA DE DETALHE DA OBRA
   ========================================= */

function initPageDetalhe() {
    const container = document.getElementById('detalhe-obra');
    if (!container) return;

    const id = new URLSearchParams(location.search).get('id');
    const indice = projetos.findIndex(p => p.id === id);

    if (indice === -1) {
        definirCabecalho('OBRA NÃO ENCONTRADA', 'O projeto que você procura não está disponível.');
        container.innerHTML = `
            <div class="detalhe-vazio">
                <p>Não encontramos essa obra. Ela pode ter sido removida ou o link está incorreto.</p>
                <a href="projects.html" class="btn-lodge">VER TODAS AS OBRAS <i class="fas fa-arrow-right"></i></a>
            </div>`;
        return;
    }

    const proj = projetos[indice];
    const anterior = projetos[(indice - 1 + projetos.length) % projetos.length];
    const proximo = projetos[(indice + 1) % projetos.length];

    document.title = `${proj.titulo} - Lodge Engenharia`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', `${proj.servico} - ${proj.localizacao}. ${proj.descricao}`);
    definirCabecalho(proj.titulo, proj.servico);
    usarCapaNoCabecalho(proj.imgCapa);

    const assunto = encodeURIComponent(`Orçamento - obra semelhante a ${proj.titulo}`);
    const imagens = proj.imagens?.length ? proj.imagens : [proj.imgCapa];

    container.innerHTML = `
        <nav class="detalhe-topo" aria-label="Navegação da obra">
            <a href="projects.html?categoria=${encodeURIComponent(proj.categoria)}" class="btn-back">
                <i class="fas fa-arrow-left" aria-hidden="true"></i> Obras de ${proj.categoria}
            </a>
            <div class="detalhe-setas">
                <a href="detalhe.html?id=${encodeURIComponent(anterior.id)}" aria-label="Obra anterior: ${anterior.titulo}"><i class="fas fa-chevron-left"></i></a>
                <a href="detalhe.html?id=${encodeURIComponent(proximo.id)}" aria-label="Próxima obra: ${proximo.titulo}"><i class="fas fa-chevron-right"></i></a>
            </div>
        </nav>

        <div class="detalhe-grid">
            <div class="detalhe-galeria">
                <button type="button" class="detalhe-imagem-principal" aria-label="Ampliar imagem"></button>
                ${imagens.length > 1 ? '<div class="detalhe-miniaturas"></div>' : ''}
            </div>

            <aside class="detalhe-info">
                <span class="projeto-tag">${proj.categoria}</span>
                <h2>${proj.titulo}</h2>
                <p class="detalhe-descricao">${proj.descricao}</p>
                <dl>${fichaTecnica(proj)}</dl>
                ${proj.escopo?.length ? `
                <div class="detalhe-escopo">
                    <h3>Escopo executado</h3>
                    <ul>${proj.escopo.map(e => `<li><i class="fas fa-check" aria-hidden="true"></i> ${e}</li>`).join('')}</ul>
                </div>` : ''}
                <div class="detalhe-cta">
                    <p>Tem um projeto parecido?</p>
                    <a href="mailto:${CONTATO.email}?subject=${assunto}" class="btn-lodge">SOLICITAR ORÇAMENTO <i class="fas fa-envelope"></i></a>
                    <a href="${CONTATO.telefoneLink}" class="detalhe-telefone"><i class="fas fa-phone"></i> ${CONTATO.telefone}</a>
                </div>
            </aside>
        </div>

        <section class="detalhe-relacionadas">
            <h2>Outras obras</h2>
            <div class="galeria-grid galeria-3col"></div>
        </section>
    `;

    montarGaleriaDetalhe(container, imagens, proj.titulo);

    // Relacionadas: mesma categoria primeiro, depois completa com as demais
    const mesmaCategoria = projetos.filter(p => p.id !== proj.id && p.categoria === proj.categoria);
    const outras = projetos.filter(p => p.id !== proj.id && p.categoria !== proj.categoria);
    const relacionadas = [...mesmaCategoria, ...outras].slice(0, 3);
    const grid = container.querySelector('.detalhe-relacionadas .galeria-grid');
    relacionadas.forEach(p => grid.appendChild(criarCardProjeto(p)));
}

/** Linhas da ficha técnica: só mostra os campos que a obra tem. */
function fichaTecnica(proj) {
    const campos = [
        ['fa-building', 'Cliente', proj.cliente],
        ['fa-hammer', 'Serviço', proj.servico],
        ['fa-ruler-combined', 'Área', proj.area],
        ['fa-calendar', 'Ano', proj.ano],
        ['fa-map-marker-alt', 'Local', proj.localizacao],
    ];
    return campos
        .filter(([, , valor]) => valor)
        .map(([icone, rotulo, valor]) => `<div><dt><i class="fas ${icone}"></i> ${rotulo}</dt><dd>${valor}</dd></div>`)
        .join('');
}

function usarCapaNoCabecalho(imgCapa) {
    const header = document.querySelector('.page-header');
    if (!header) return;
    const bg = criarImagem(imgCapa, '', { lazy: false });
    bg.className = 'page-header-video';
    bg.setAttribute('aria-hidden', 'true');
    header.prepend(bg);
}

function montarGaleriaDetalhe(container, imagens, titulo) {
    const principal = container.querySelector('.detalhe-imagem-principal');
    const miniaturas = container.querySelector('.detalhe-miniaturas');
    let atual = 0;

    function mostrar(i) {
        atual = i;
        principal.replaceChildren(criarImagem(imagens[i], `${titulo} - foto ${i + 1}`, { lazy: false }));
        miniaturas?.querySelectorAll('button').forEach((b, j) => b.classList.toggle('ativa', j === i));
    }

    imagens.forEach((arq, i) => {
        if (!miniaturas) return;
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', `Ver foto ${i + 1}`);
        b.appendChild(criarImagem(arq, ''));
        b.addEventListener('click', () => mostrar(i));
        miniaturas.appendChild(b);
    });

    // Lightbox simples com <dialog>
    const dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.innerHTML = `<button type="button" class="lightbox-fechar" aria-label="Fechar"><i class="fas fa-times"></i></button>`;
    document.body.appendChild(dialog);
    dialog.querySelector('.lightbox-fechar').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

    principal.addEventListener('click', () => {
        dialog.querySelector('img')?.remove();
        dialog.appendChild(criarImagem(imagens[atual], titulo, { lazy: false }));
        dialog.showModal();
    });

    mostrar(0);
}

/* =========================================
   BIOGRAFIA
   ========================================= */

function initPageBio() {
    definirCabecalho('NOSSA HISTÓRIA', 'Mais de 35 anos construindo com qualidade, preço justo e prazo.');
    iniciarLinhaDoTempo();
}

function iniciarLinhaDoTempo() {
    const botoes = document.querySelectorAll('.timeline-year-btn');
    const conteudos = document.querySelectorAll('.timeline-item-content');
    if (!botoes.length) return;

    function mostrar(ano) {
        botoes.forEach(b => {
            const ativo = b.dataset.year === ano;
            b.classList.toggle('active', ativo);
            b.setAttribute('aria-selected', String(ativo));
            b.tabIndex = ativo ? 0 : -1;
        });
        conteudos.forEach(c => c.classList.toggle('active', c.dataset.yearContent === ano));
    }

    botoes.forEach((btn, i) => {
        btn.addEventListener('click', () => mostrar(btn.dataset.year));
        // Setas do teclado navegam entre os anos
        btn.addEventListener('keydown', e => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            const prox = botoes[(i + (e.key === 'ArrowRight' ? 1 : -1) + botoes.length) % botoes.length];
            prox.focus();
            mostrar(prox.dataset.year);
        });
    });

    mostrar(document.querySelector('.timeline-year-btn.active')?.dataset.year || botoes[0].dataset.year);
}
