// js/db.js

export const projetos = [
    {
        id: "itau",
        titulo: "ITAÚ CULTURAL",
        categoria: "Cultural",
        localizacao: "Avenida Paulista, São Paulo - SP",
        servico: "Construção de Museu e Espaço Cultural",
        area: "5.000m²",
        imgCapa: "itau/image.png",
        imagens: ["itau/image.png"],
        descricao: "Projeto icônico na Avenida Paulista com foco em espaços culturais."
    },
    {
        id: "bioritmo",
        titulo: "BIO RITMO",
        categoria: "Esportivo",
        localizacao: "Chácara Santo Antônio, São Paulo - SP",
        servico: "Construção de Academia Completa",
        area: "2.500m²",
        imgCapa: "bioRitmo/bioritmo.jpg",
        imagens: ["bioRitmo/bioritmo.jpg"],
        descricao: "Infraestrutura completa para rede de academias de alto padrão."
    },
    {
        id: "bienal",
        titulo: "MUSEU FUNDAÇÃO BIENAL",
        categoria: "Cultural",
        localizacao: "Parque Ibirapuera, São Paulo - SP",
        servico: "Construção de Sanitários, Recepção e Cozinha",
        area: "Sob consulta",
        imgCapa: "bienal/bienal.png",
        imagens: ["bienal/bienal.png"],
        descricao: "Reformas essenciais em um dos marcos arquitetônicos de SP."
    },
    {
        id: "volkswagen",
        titulo: "VOLKSWAGEN",
        categoria: "Automotivo",
        localizacao: "São Paulo - SP",
        servico: "Construção de Concessionária Automotiva",
        area: "1.800m²",
        imgCapa: "volkswagen/volks02.jpg",
        imagens: ["volkswagen/volks02.jpg"],
        descricao: "Concessionária moderna seguindo os padrões globais da marca."
    },
    {
        id: "canal",
        titulo: "CANAL",
        categoria: "Varejo",
        localizacao: "Shopping Jardim Sul, São Paulo - SP",
        servico: "Construção de Loja Varejo",
        area: "350m²",
        imgCapa: "canal/canal-concept01.jpg",
        imagens: ["canal/canal-concept01.jpg"],
        descricao: "Loja conceito em shopping center de alto fluxo."
    },
    {
        id: "accenture",
        titulo: "ACCENTURE",
        categoria: "Corporativo",
        localizacao: "São Paulo - SP",
        servico: "Retrofit da Fachada e Áreas Externas",
        area: "Sob consulta",
        imgCapa: "accenture/accenture03.jpg",
        imagens: ["accenture/accenture03.jpg"],
        descricao: "Modernização de fachada corporativa."
    },
    {
        id: "agfa",
        titulo: "AGFA",
        categoria: "Corporativo",
        localizacao: "Rua Dr. Fernandes Coelho, 64, Pinheiros, São Paulo - SP",
        servico: "Execução da Nova Sede Corporativa",
        area: "Sob consulta",
        imgCapa: "agfa1.png",
        imagens: ["agfa1.png"],
        descricao: "Nova sede administrativa com foco em integração."
    },
    {
        id: "barzel",
        titulo: "BARZEL PROPERTIES",
        categoria: "Comercial",
        localizacao: "Rua Lemos Monteiro, 120, Pinheiros, São Paulo - SP",
        servico: "Execução de Academia e Salão de Beleza",
        area: "Sob consulta",
        imgCapa: "barzel1.png",
        imagens: ["barzel1.png"],
        descricao: "Espaços de bem-estar e serviços em empreendimento comercial."
    },
    {
        id: "ibirapuera",
        titulo: "IBIRAPUERA",
        categoria: "Paisagismo",
        localizacao: "Parque Ibirapuera, São Paulo - SP",
        servico: "Execução de Projeto Paisagístico",
        area: "1.200m²",
        imgCapa: "obra14.jpg",
        imagens: ["obra14.jpg"],
        descricao: "Intervenção paisagística em área verde nobre."
    },
    {
        id: "tam",
        titulo: "TAM",
        categoria: "Aviação",
        localizacao: "São Paulo - SP",
        servico: "Maquete de Aeronave e Piscina",
        area: "800m²",
        imgCapa: "obra6.jpg",
        imagens: ["obra6.jpg"],
        descricao: "Projeto especial de mock-up e área de lazer."
    },
    {
        id: "br_properties",
        titulo: "BR PROPERTIES",
        categoria: "Corporativo",
        localizacao: "São Paulo - SP",
        servico: "Reforma de Fachada e Térreo",
        area: "4.000m²",
        imgCapa: "obra12.jpg",
        imagens: ["obra12.jpg"],
        descricao: "Revitalização de edifício comercial de grande porte."
    },
    {
        id: "uol",
        titulo: "UOL",
        categoria: "Tecnologia",
        localizacao: "São Paulo - SP",
        servico: "Reforma Geral e Construção de Datacenter",
        area: "7.500m²",
        imgCapa: "uol_reuniao3.jpg",
        imagens: ["uol_reuniao3.jpg"],
        descricao: "Obra complexa envolvendo infraestrutura crítica de dados."
    },
    {
        id: "autonomy",
        titulo: "BIRMANN 8",
        categoria: "Corporativo",
        localizacao: "Edifício Birmann 8, São Paulo - SP",
        servico: "Retrofit do Lobby do Prédio",
        area: "1.500m²",
        imgCapa: "obra9.jpg",
        imagens: ["obra9.jpg"],
        descricao: "Modernização do hall de entrada de edifício corporativo."
    },
    {
        id: "escritorio-itaim",
        titulo: "SCHERING-PLOUGH",
        categoria: "Corporativo",
        localizacao: "Itaim Bibi, São Paulo - SP",
        servico: "Execução de Novo Escritório Corporativo",
        area: "2.700m²",
        imgCapa: "schering1.png",
        imagens: ["schering1.png"],
        descricao: "Escritório de alto padrão em região nobre."
    },
    {
        id: "terraco-italia",
        titulo: "TERRAÇO ITÁLIA",
        categoria: "Gastronomia",
        localizacao: "Av. Ipiranga, 344, República, São Paulo - SP",
        servico: "Reforma da Cozinha Principal",
        area: "Sob consulta",
        imgCapa: "ti1.png",
        imagens: ["ti1.png"],
        descricao: "Reforma técnica em um dos restaurantes mais famosos da cidade."
    },
    {
        id: "outlet-taubate",
        titulo: "HINES",
        categoria: "Varejo",
        localizacao: "Av. Dom Pedro I, 800, Taubaté - SP",
        servico: "Construção de Praça de Alimentação",
        area: "Sob consulta",
        imgCapa: "hines1.png",
        imagens: ["hines1.png"],
        descricao: "Obra em shopping center em funcionamento."
    },
    {
        id: "reforma-fabrica",
        titulo: "AVON",
        categoria: "Industrial",
        localizacao: "São Paulo - SP",
        servico: "Reforma de Sanitários, Laboratórios, Refeitório e Cozinha Industrial",
        area: "Sob consulta",
        imgCapa: "avon3.png",
        imagens: ["avon3.png"],
        descricao: "Adequação de instalações industriais e de bem-estar."
    },
    {
        id: "editora-globo",
        titulo: "EDITORA GLOBO",
        categoria: "Corporativo",
        localizacao: "Av. Nove de Julho, 5229, São Paulo - SP",
        servico: "Execução de Novo Layout para 6 Andares",
        area: "Sob consulta",
        imgCapa: "globo1.png",
        imagens: ["globo1.png"],
        descricao: "Reestruturação completa de múltiplos andares corporativos."
    },
    {
        id: "vogue",
        titulo: "VOGUE",
        categoria: "Corporativo",
        localizacao: "São Paulo - SP",
        servico: "Implantação de Escritório Corporativo",
        area: "600m²",
        imgCapa: "obra2.jpg",
        imagens: ["obra2.jpg"],
        descricao: "Escritório boutique com acabamentos finos."
    },
    {
        id: "souza_cruz",
        titulo: "SOUZA CRUZ",
        categoria: "Logística",
        localizacao: "CD Vila Sônia, São Paulo - SP",
        servico: "Implantação de CD e Reformas na Sede",
        area: "3.000m²",
        imgCapa: "souza1.png",
        imagens: ["souza1.png"],
        descricao: "Obras em centro de distribuição e escritório administrativo."
    }
];