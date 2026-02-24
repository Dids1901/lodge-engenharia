import { projetos } from './db.js';

document.addEventListener('DOMContentLoaded', () => {
    iniciarContadores();
    gerarCarrosselHome();
});

/* --- 1. Lógica dos Contadores Animados --- */
function iniciarContadores() {
    const statNumbers = document.querySelectorAll('#company-stats .stat-number');
    const statsSection = document.getElementById('company-stats');
    let animationStarted = false;

    if (!statsSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animationStarted) {
                animationStarted = true;
                statNumbers.forEach(span => {
                    const target = parseInt(span.dataset.target);
                    const prefix = span.dataset.prefix || "";
                    animateValue(span, 0, target, 2000, prefix);
                });
            }
        });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
}

function animateValue(element, start, end, duration, prefix) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.innerText = prefix + Math.floor(progress * (end - start) + start);
        if (progress < 1) window.requestAnimationFrame(step);
        else element.innerText = prefix + end;
    };
    window.requestAnimationFrame(step);
}

/* --- 2. Lógica do Carrossel Complexo (Com Barras) --- */
function gerarCarrosselHome() {
    const wrapper = document.getElementById('home-carrossel-wrapper');
    const navContainer = document.getElementById('home-carrossel-nav');
    
    if (!wrapper || !navContainer) return;

    // A. Separar os projetos em grupos de 3 (Chunks)
    const projetosDestaque = projetos.slice(0, 9); // Pega os 9 primeiros do DB
    const tamanhoGrupo = 3;
    const grupos = [];

    for (let i = 0; i < projetosDestaque.length; i += tamanhoGrupo) {
        grupos.push(projetosDestaque.slice(i, i + tamanhoGrupo));
    }

    // B. Gerar HTML dos Blocos
    grupos.forEach((grupo, index) => {
        const blocoDiv = document.createElement('div');
        blocoDiv.className = `bloco-projetos ${index === 0 ? 'bloco-ativo' : ''}`;
        if (index !== 0) blocoDiv.style.display = 'none'; // Esconde os não ativos inicialmente

        let htmlInterno = '';
        grupo.forEach(proj => {
            htmlInterno += `
                <div class="projeto">
                    <div class="imagem-projeto">
                        <img src="assets/img/${proj.imgCapa}" alt="${proj.titulo}">
                    </div>
                    <div class="info-projeto">
                        <h3>${proj.titulo}</h3>
                        <p><i class="fas fa-bed"></i> ${proj.categoria}</p>
                        <p><i class="fas fa-ruler-combined"></i> ${proj.area}</p>
                        <p><i class="fas fa-map-marker-alt"></i> ${proj.localizacao}</p>
                        <a href="detalhe.html?id=${proj.id}" class="btn-lodge">QUERO CONHECER <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
            `;
        });
        blocoDiv.innerHTML = htmlInterno;
        wrapper.appendChild(blocoDiv);

        // C. Gerar Barras de Navegação
        const barraDiv = document.createElement('div');
        barraDiv.className = `barra-nav-container ${index === 0 ? 'ativa' : ''}`;
        barraDiv.dataset.index = index;
        barraDiv.innerHTML = `<div class="barra-progresso" style="${index === 0 && window.innerWidth > 992 ? 'height: 0%' : 'width: 0%'}"></div>`;
        navContainer.appendChild(barraDiv);
    });

    // D. Iniciar a lógica de rotação (Portada do seu código original)
    iniciarLogicaRotacao();
}

function iniciarLogicaRotacao() {
    const blocos = document.querySelectorAll('.bloco-projetos');
    const barras = document.querySelectorAll('.barra-nav-container');
    const TEMPO_POR_SLIDE = 7000;
    let indexAtual = 0;
    let timer;

    function resetarBarras() {
        barras.forEach(b => {
            b.classList.remove('ativa');
            const p = b.querySelector('.barra-progresso');
            p.style.transition = 'none';
            p.style.height = '0%';
            p.style.width = '0%';
        });
    }

    function animarBarra(index) {
        const p = barras[index].querySelector('.barra-progresso');
        const isMobile = window.innerWidth <= 992;
        
        // Pequeno delay para garantir que a transição funcione após o reset
        setTimeout(() => {
            p.style.transition = isMobile ? `width ${TEMPO_POR_SLIDE}ms linear` : `height ${TEMPO_POR_SLIDE}ms linear`;
            if (isMobile) p.style.width = '100%';
            else p.style.height = '100%';
        }, 50);
    }

    function mudarSlide(novoIndex) {
        // Efeitos de saída/entrada
        blocos[indexAtual].classList.remove('bloco-ativo');
        blocos[indexAtual].style.display = 'none';
        
        indexAtual = novoIndex;
        if (indexAtual >= blocos.length) indexAtual = 0;

        blocos[indexAtual].style.display = 'grid'; // Ou flex, dependendo do CSS
        // Força reflow
        void blocos[indexAtual].offsetWidth; 
        blocos[indexAtual].classList.add('bloco-ativo');

        // Atualiza barras
        resetarBarras();
        barras[indexAtual].classList.add('ativa');
        
        // Reinicia timer
        clearTimeout(timer);
        animarBarra(indexAtual);
        timer = setTimeout(() => mudarSlide(indexAtual + 1), TEMPO_POR_SLIDE);
    }

    // Clique nas barras
    barras.forEach((barra, idx) => {
        barra.addEventListener('click', () => {
            mudarSlide(idx);
        });
    });

    // Start inicial
    animarBarra(0);
    timer = setTimeout(() => mudarSlide(1), TEMPO_POR_SLIDE);
}