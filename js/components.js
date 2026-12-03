// js/components.js

const LINKS = [
    { href: 'index.html', label: 'INÍCIO', page: 'home' },
    { href: 'projects.html', label: 'OBRAS', page: 'projects' },
    { href: 'biografia.html', label: 'SOBRE NÓS', page: 'bio' },
    { href: '#contato-footer', label: 'CONTATO', page: null },
];

export const CONTATO = {
    endereco: 'Rua Bacaetava, 191 – cj. 1109, Brooklin, São Paulo - SP, CEP 04705-010',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Bacaetava+191+Brooklin+Sao+Paulo',
    telefone: '(11) 3539-9905',
    telefoneLink: 'tel:+551135399905',
    celular: '(11) 97435-1647',
    celularLink: 'tel:+5511974351647',
    email: 'lodge@lodge.com.br',
    horario: 'Seg a Sex - 8:00 às 18:00',
    razaoSocial: 'Lodge Engenharia e Construções Ltda.',
    cnpj: '61.811.816/0001-90',
    crea: '0362378',
};

/** Descobre em qual página estamos a partir da URL. */
export function paginaAtual() {
    const path = window.location.pathname;
    if (path.includes('projects.html')) return 'projects';
    if (path.includes('biografia.html')) return 'bio';
    if (path.includes('detalhe.html')) return 'detalhe';
    return 'home';
}

function linksHTML(atual) {
    return LINKS.map(l => {
        // Na página de detalhe, destaca "OBRAS"
        const ativo = l.page && (l.page === atual || (atual === 'detalhe' && l.page === 'projects'));
        return `<li><a href="${l.href}"${ativo ? ' class="ativo" aria-current="page"' : ''}>${l.label}</a></li>`;
    }).join('');
}

export function carregarHeader() {
    const header = document.querySelector('header');
    if (!header) return;

    const atual = paginaAtual();

    const navbarHTML = `
        <nav class="navbar" aria-label="Menu principal">
            <a href="index.html" class="logo-link" aria-label="Lodge Engenharia - Início">
                <img src="assets/img/lodgeLogoBranco.png" class="logo logo-branco" alt="Lodge Engenharia">
                <img src="assets/img/lodgeLogo.png" class="logo logo-escuro" alt="Lodge Engenharia">
            </a>
            <ul>${linksHTML(atual)}</ul>
        </nav>

        <button id="menuBtn" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="sideNav">
            <i class="fas fa-bars" aria-hidden="true"></i>
        </button>

        <div id="sideNavOverlay" hidden></div>
        <aside id="sideNav" aria-hidden="true">
            <nav aria-label="Menu mobile">
                <ul>${linksHTML(atual)}</ul>
            </nav>
        </aside>
    `;

    if (atual === 'home') {
        // Na home, apenas insere o navbar mantendo o vídeo e os textos do HTML.
        header.insertAdjacentHTML('afterbegin', navbarHTML);
    } else {
        // Na página de detalhe o fundo é a foto da obra (definida em app.js), sem vídeo.
        const videoHTML = atual === 'detalhe' ? '' : `
            <video autoplay muted loop playsinline class="page-header-video" poster="assets/img/posters/buildings.jpg" aria-hidden="true">
                <source src="assets/video/buildings.mp4" type="video/mp4">
            </video>`;
        header.innerHTML = `
            ${videoHTML}
            ${navbarHTML}
            <div class="header-content">
                <h1 id="page-title">LODGE ENGENHARIA</h1>
                <p id="page-subtitle">Excelência em construção</p>
            </div>
        `;
    }

    ativarMenuMobile();
    ativarNavbarScroll();
    configurarVideos();
}

export function carregarFooter() {
    const footerContainer = document.getElementById('contato-footer');
    if (!footerContainer) return;

    const ano = new Date().getFullYear();

    footerContainer.innerHTML = `
        <div class="footer-container-grid">
            <div class="footer-branding">
                <img src="assets/img/lodgeLogoBranco.png" alt="Lodge Engenharia" class="footer-logo">
                <p class="footer-tagline">Construindo o Futuro com Qualidade e Inovação.</p>
            </div>

            <div class="contato-detalhes">
                <div>
                    <h3>Entre em Contato</h3>
                    <p><i class="fas fa-map-marker-alt" aria-hidden="true"></i>
                        <a href="${CONTATO.mapsUrl}" target="_blank" rel="noopener">${CONTATO.endereco}</a></p>
                    <p><i class="fas fa-phone" aria-hidden="true"></i>
                        <a href="${CONTATO.telefoneLink}">${CONTATO.telefone}</a></p>
                    <p><i class="fas fa-mobile-alt" aria-hidden="true"></i>
                        <a href="${CONTATO.celularLink}">${CONTATO.celular}</a></p>
                    <p><i class="fas fa-envelope" aria-hidden="true"></i>
                        <a href="mailto:${CONTATO.email}">${CONTATO.email}</a></p>
                </div>
                <div>
                    <h3>Horário</h3>
                    <p><i class="fas fa-clock" aria-hidden="true"></i> ${CONTATO.horario}</p>
                </div>
            </div>
        </div>
        <footer>
            <p>&copy; ${ano} ${CONTATO.razaoSocial} – CNPJ ${CONTATO.cnpj} – CREA ${CONTATO.crea}</p>
            <p class="mencao">Desenvolvido por Diogo Coutinho</p>
        </footer>
    `;
}

function ativarMenuMobile() {
    const menuBtn = document.getElementById('menuBtn');
    const sideNav = document.getElementById('sideNav');
    const overlay = document.getElementById('sideNavOverlay');
    if (!menuBtn || !sideNav) return;

    const icone = menuBtn.querySelector('i');

    function setAberto(aberto) {
        sideNav.classList.toggle('aberto', aberto);
        sideNav.setAttribute('aria-hidden', String(!aberto));
        menuBtn.setAttribute('aria-expanded', String(aberto));
        menuBtn.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
        icone.className = aberto ? 'fas fa-times' : 'fas fa-bars';
        if (overlay) overlay.hidden = !aberto;
        document.body.classList.toggle('menu-aberto', aberto);
    }

    menuBtn.addEventListener('click', () => setAberto(!sideNav.classList.contains('aberto')));
    overlay?.addEventListener('click', () => setAberto(false));
    sideNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setAberto(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setAberto(false); });
}

function ativarNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    const atualizar = () => navbar.classList.toggle('navbar-scrolled', window.scrollY > 50);
    window.addEventListener('scroll', atualizar, { passive: true });
    atualizar(); // caso a página recarregue já rolada
}

/**
 * - Pausa vídeos de fundo para quem pediu menos animação no sistema.
 * - Vídeos com [data-lazy] só baixam quando chegam perto da tela.
 */
function configurarVideos() {
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduzido) {
        document.querySelectorAll('video[autoplay]').forEach(v => {
            v.removeAttribute('autoplay');
            v.pause();
        });
        return; // vídeos lazy ficam só com o poster
    }

    const lazy = document.querySelectorAll('video[data-lazy]');
    if (!lazy.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(({ isIntersecting, target: video }) => {
            if (!isIntersecting) return;
            obs.unobserve(video);
            video.querySelectorAll('source[data-src]').forEach(s => { s.src = s.dataset.src; });
            video.load();
            video.play().catch(() => { /* autoplay bloqueado: fica o poster */ });
        });
    }, { rootMargin: '300px 0px' });

    lazy.forEach(v => observer.observe(v));
}
