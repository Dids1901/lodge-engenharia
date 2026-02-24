import { projetos } from './db.js';
import { carregarHeader, carregarFooter } from './components.js';

document.addEventListener('DOMContentLoaded', () => {
    carregarHeader(); // Carrega o header (Navbar)
    carregarFooter(); // Carrega o footer

    const path = window.location.pathname;
    
    // Identifica onde estamos e roda o script necessário
    if (path.includes('projects.html')) {
        initPageProjects();
    } 
    else if (path.includes('biografia.html')) {
        initPageBio();
    } 
    else if (path === '/' || path.includes('index.html') || path === '' || path.endsWith('/')) {
        initPageHome();
    }
});

/* =========================================
   LÓGICA DA HOME
   ========================================= */
/* LÓGICA DA HOME */
function initPageHome() {
    iniciarContadores();
    // Passa o ID da Home e diz que quer limitar a 8 projetos
    inicializarGaleria('home-carrossel-wrapper', 8); 
}

/* LÓGICA DAS PÁGINAS INTERNAS */
function initPageProjects() {
    const title = document.getElementById('page-title');
    const subtitle = document.getElementById('page-subtitle');
    if(title) title.innerText = "PORTFÓLIO DE OBRAS";
    if(subtitle) subtitle.innerText = "Conheça a excelência por trás de cada empreendimento.";
    
    // Passa o ID da página de Obras e 'null' no limite para mostrar TODOS
    inicializarGaleria('projects-grid-wrapper', null); 
}
// Lógica dos Contadores
function iniciarContadores() {
    const statsSection = document.getElementById('company-stats');
    if (!statsSection) return;

    const observer = new IntersectionObserver((entries, observerInstance) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                document.querySelectorAll('.stat-number').forEach(span => {
                    const target = parseInt(span.dataset.target);
                    const prefix = span.dataset.prefix || "";
                    animateValue(span, 0, target, 2000, prefix);
                });
                observerInstance.disconnect();
            }
        });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
}

function animateValue(obj, start, end, duration, prefix) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = prefix + Math.floor(progress * (end - start) + start);
        if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
}
/* =========================================
   LÓGICA UNIFICADA DA GALERIA (HOME E OBRAS)
   ========================================= */
function inicializarGaleria(wrapperId, limiteProjetos = null) {
    const wrapper = document.getElementById(wrapperId);
    const filtrosContainer = document.getElementById('filtros-categoria');
    
    if (!wrapper) return;

    // 1. Criar botões se o container existir e ainda estiver vazio
    if (filtrosContainer && filtrosContainer.innerHTML === '') {
        const categoriasUnicas = ["Todos", ...new Set(projetos.map(p => p.categoria))];
        
        categoriasUnicas.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = 'btn-filtro' + (cat === 'Todos' ? ' ativo' : '');
            btn.innerText = cat;
            
            btn.onclick = () => {
                document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('ativo'));
                btn.classList.add('ativo');
                renderizarProjetos(cat);
            };
            filtrosContainer.appendChild(btn);
        });
    }

    // 2. Função interna para renderizar os cards
    function renderizarProjetos(categoriaFiltro) {
        wrapper.style.opacity = '0';
        
        setTimeout(() => {
            wrapper.innerHTML = '';
            
            let projetosFiltrados = projetos;
            
            if (categoriaFiltro !== 'Todos') {
                projetosFiltrados = projetos.filter(p => p.categoria === categoriaFiltro);
            }
            
            // Aplica o limite apenas se ele for definido (ex: na Home)
            if (limiteProjetos) {
                projetosFiltrados = projetosFiltrados.slice(0, limiteProjetos);
            }

            if(projetosFiltrados.length === 0) {
                wrapper.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #666;">Nenhum projeto encontrado nesta categoria.</p>';
            } else {
                projetosFiltrados.forEach(proj => {
                    const card = document.createElement('div');
                    card.className = 'projeto-card';
                    card.innerHTML = `
                        <img src="assets/img/${proj.imgCapa}" alt="${proj.titulo}">
                        <div class="projeto-overlay">
                            <h3>${proj.titulo}</h3>
                            <p><i class="fas fa-hammer"></i> ${proj.servico}</p>
                            <p><i class="fas fa-map-marker-alt"></i> ${proj.localizacao}</p>
                            <a href="detalhe.html?id=${proj.id}" class="btn-lodge">
                                VER DETALHES <i class="fas fa-plus"></i>
                            </a>
                        </div>
                    `;
                    wrapper.appendChild(card);
                });
            }
            
            wrapper.style.opacity = '1';
            wrapper.style.transition = 'opacity 0.4s ease';
        }, 300); 
    }

    // Inicializa mostrando "Todos"
    renderizarProjetos('Todos');
}
/* =========================================
   PÁGINAS INTERNAS
   ========================================= */

/* LÓGICA DA PÁGINA DE BIOGRAFIA */
function initPageBio() {
    const title = document.getElementById('page-title');
    const subtitle = document.getElementById('page-subtitle');
    
    if(title) title.innerText = "NOSSA HISTÓRIA";
    if(subtitle) subtitle.innerText = "Mais de 30 anos construindo o futuro com excelência e paixão.";

    // Inicia o componente da linha do tempo
    iniciarLinhaDoTempo();
}

// Função isolada para gerenciar a Linha do Tempo
function iniciarLinhaDoTempo() {
    const timelineYearBtns = document.querySelectorAll('.timeline-year-btn');
    const timelineContents = document.querySelectorAll('.timeline-item-content');
    const timelineContentPanel = document.querySelector('.timeline-content-panel');

    if (!timelineContentPanel) return; // Segurança caso a classe não exista

    function showTimelineContent(year) {
        timelineYearBtns.forEach(btn => btn.classList.remove('active'));
        timelineContents.forEach(content => content.classList.remove('active'));

        const targetBtn = document.querySelector(`.timeline-year-btn[data-year="${year}"]`);
        const targetContent = document.querySelector(`.timeline-item-content[data-year-content="${year}"]`);

        if (targetBtn) targetBtn.classList.add('active');
        
        if (targetContent) {
            const currentHeight = timelineContentPanel.clientHeight;
            timelineContentPanel.style.height = currentHeight + 'px';
            
            requestAnimationFrame(() => {
                targetContent.classList.add('active');
                timelineContentPanel.style.height = targetContent.offsetHeight + 'px';
                timelineContentPanel.style.transition = 'height 0.5s ease-in-out';
            });

            setTimeout(() => {
                timelineContentPanel.style.height = '';
                timelineContentPanel.style.transition = '';
            }, 500);
        }
    }

    timelineYearBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showTimelineContent(this.dataset.year);
        });
    });

    // Inicialização
    const initialActiveContent = document.querySelector('.timeline-item-content.active');
    if (initialActiveContent) {
        timelineContentPanel.style.height = initialActiveContent.offsetHeight + 'px';
    } else if (timelineYearBtns.length > 0) {
        showTimelineContent(timelineYearBtns[0].dataset.year);
    }

    let resizeTimeoutTimeline;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeoutTimeline);
        resizeTimeoutTimeline = setTimeout(() => {
            const activeContent = document.querySelector('.timeline-item-content.active');
            if (activeContent) {
                timelineContentPanel.style.height = activeContent.offsetHeight + 'px';
            }
        }, 200);
    });
}