// js/components.js

export function carregarHeader() {
    const path = window.location.pathname;
    // Verifica se é a home (raiz, index.html ou vazio)
    const isHome = path.includes('index.html') || path === '/' || path.endsWith('/');

    // HTML comum do Navbar e Menu Mobile
    const navbarHTML = `
        <nav class="navbar">
            <img src="assets/img/lodgeLogo.png" class="logo logo-branco" alt="Lodge Logo">
            <img src="assets/img/lodgeLogo.png" class="logo logo-escuro" alt="Lodge Logo">
            <ul>
                <li><a href="index.html">INÍCIO</a></li>
                <li><a href="projects.html">OBRAS</a></li>
                <li><a href="biografia.html">SOBRE NÓS</a></li>
                <li><a href="#contato-footer">CONTATO</a></li>
            </ul>
        </nav>
        
        <div id="menuBtn"><img src="assets/img/menu.png" id="menuIcon" style="width:30px;"></div>
        
        <aside id="sideNav">
            <nav>
                <ul>
                    <li><a href="index.html">INÍCIO</a></li>
                    <li><a href="projects.html">OBRAS</a></li>
                    <li><a href="biografia.html">SOBRE NÓS</a></li>
                    <li><a href="#contato-footer">CONTATO</a></li>
                </ul>
            </nav>
        </aside>
    `;

    const header = document.querySelector('header');
    if (!header) return;

    if (isHome) {
        // --- LÓGICA DA HOME ---
        // Apenas INSERE o navbar no topo, mantendo o HTML original (vídeo e textos) intacto.
        header.insertAdjacentHTML('afterbegin', navbarHTML);
    } else {
        // --- LÓGICA DAS PÁGINAS INTERNAS ---
        // Substitui tudo pelo cabeçalho padrão
        header.innerHTML = `
            <video autoplay muted loop playsinline class="page-header-video">
                <source src="assets/video/buildings.mp4" type="video/mp4">
            </video>
            <div class="overlay-video"></div>
            
            ${navbarHTML}

            <div class="header-content">
                <h1 id="page-title">LODGE ENGENHARIA</h1>
                <p id="page-subtitle">Excelência em construção</p>
            </div>
        `;
    }

    ativarMenuMobile();
    ativarNavbarScroll();
}

export function carregarFooter() {
    // Mantido igual, pois o footer é igual para todos
    const footerHTML = `
        <div class="footer-container-grid">
            <div class="contato-info-coluna">
                <div class="footer-branding">
                    <img src="assets/img/lodgeLogoBranco.png" alt="Lodge Engenharia" class="footer-logo">
                    <p class="footer-tagline">Construindo o Futuro com Qualidade e Inovação.</p>
                </div>
                
                <div class="contato-detalhes">
                    <div>
                        <h3>Entre em Contato</h3>
                        <p><i class="fas fa-map-marker-alt"></i> Rua Alexandre Dumas, 1601, SP</p>
                        <p><i class="fas fa-phone"></i> +55 (11) 3539-9905</p>
                        <p><i class="fas fa-envelope"></i> lodge@lodge.com.br</p>
                    </div>
                    <div>
                        <h3>Horário</h3>
                        <p><i class="fas fa-clock"></i> Seg a Sex - 8:00 às 18:00</p>
                    </div>
                </div>
            </div>
        </div>
        <footer>
            <p>&copy; 2025 Lodge Engenharia - Todos os direitos reservados.</p>
            <p class="mencao">Desenvolvido por <a href="#">Diogo Coutinho</a></p>
        </footer>
    `;
    
    const footerContainer = document.getElementById('contato-footer');
    if (footerContainer) footerContainer.innerHTML = footerHTML;
}

function ativarMenuMobile() {
    const menuBtn = document.getElementById("menuBtn");
    const sideNav = document.getElementById("sideNav");
    const menuIcon = document.getElementById("menuIcon");
    
    if(menuBtn && sideNav){
        menuBtn.onclick = function(){
            if (sideNav.style.right === "0px") {
                sideNav.style.right = "-250px";
                if(menuIcon) menuIcon.src = "assets/img/menu.png";
            } else {
                sideNav.style.right = "0px";
                if(menuIcon) menuIcon.src = "assets/img/close.png"; 
            }
        }
    }
}

function ativarNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) navbar.classList.add('navbar-scrolled');
            else navbar.classList.remove('navbar-scrolled');
        });
    }
}