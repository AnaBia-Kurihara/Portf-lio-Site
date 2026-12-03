/* =========================================================
   CONTEÚDO DO SITE (PT / EN / ES) — edite só este arquivo ✦
   Textos com { pt, en, es } mudam com o seletor de idioma.
   Use *asteriscos* para destacar palavras no "Sobre".
   ========================================================= */
window.PORTFOLIO = {
  nomeCapa: ["Ana Beatriz", "Kurihara"], // aparece só na capa
  apelido: "Ana Bia",                    // aparece no resto do site
  iniciais: "AB",
  email: "bibia.oliveira.kurihara@gmail.com",
  linkedin: "https://www.linkedin.com/in/ana-beatriz-de-oliveira-kurihara/",
  github: "https://github.com/AnaBia-Kurihara",

  // Modelo 3D da boneca (.glb ou .fbx com esqueleto). Quando existir, coloque em
  // assets/boneca/ e escreva o caminho aqui, ex: "assets/boneca/boneca.glb".
  // Vazio = usa a boneca 2D animada.
  modelo3d: "assets/boneca/boneca-viva.glb?v=9",

  boneca: "assets/boneca/boneca-bracos-abertos.png",
  // Pontos do "esqueleto" da boneca, em pixels da imagem.
  // Para ajustar, abra o site com ?rig=debug no final do endereço.
  rig: {
    size: [1148, 2278],          // largura e altura da imagem
    head: [595, 215, 300, 320],  // centro x, y e raios da cabeça
    face: [590, 285, 140, 135],  // centro x, y e raios do rosto
    neck: [615, 450],            // ponto onde a cabeça "gira"
    eyeL: [524, 205, 34, 32],    // olho esquerdo: centro x, y e raios
    eyeR: [652, 231, 40, 30],    // olho direito
    amp: [28, 20, 11, 0.08],     // movimento: cabeça, rosto, íris (px) e inclinação (rad)
    skin: [588, 165],            // um ponto de pele (testa), usado na piscada
  },

  ui: {
    nav: { pt: ["Sobre", "O que eu faço", "Trajetória", "Projetos", "Contato"], en: ["About", "What I do", "Journey", "Projects", "Contact"], es: ["Sobre mí", "Lo que hago", "Trayectoria", "Proyectos", "Contacto"] },
    greet: { pt: "Olá! Eu sou", en: "Hi! I'm", es: "¡Hola! Soy" },
    stack: { pt: "Software · Data · AI · Automation", en: "Software · Data · AI · Automation", es: "Software · Data · AI · Automation" },
    role: { pt: ["SOFTWARE", "DEVELOPER"], en: ["SOFTWARE", "DEVELOPER"], es: ["SOFTWARE", "DEVELOPER"] },
    aboutTag: { pt: "Sobre mim", en: "About me", es: "Sobre mí" },
    langsTitle: { pt: "Idiomas", en: "Languages", es: "Idiomas" },
    worldTitle: { pt: "Pelo mundo", en: "Around the world", es: "Por el mundo" },
    svcTitle: { pt: ["O", "que", "eu", "faço"], en: ["What", "I", "", "do"], es: ["Lo", "que", "yo", "hago"] },
    desc: { pt: "Descrição", en: "Description", es: "Descripción" },
    skills: { pt: "Skills & ferramentas", en: "Skills & tools", es: "Habilidades y herramientas" },
    careerTitle: { pt: ["Minha trajetória", "experiência"], en: ["My journey", "experience"], es: ["Mi trayectoria", "experiencia"] },
    eduTitle: { pt: "Formação acadêmica", en: "Education", es: "Formación académica" },
    now: { pt: "Atual", en: "Present", es: "Actual" },
    projTitle: { pt: ["Meus", "Projetos"], en: ["My", "Projects"], es: ["Mis", "Proyectos"] },
    tech: { pt: "Tecnologias", en: "Technologies", es: "Tecnologías" },
    site: { pt: "Site", en: "Website", es: "Sitio" },
    certTitle: { pt: ["Conquistas", "certificados"], en: ["Achievements", "certificates"], es: ["Logros", "certificados"] },
    seeAll: { pt: ["ver todos ↓", "ver menos ↑"], en: ["see all ↓", "see less ↑"], es: ["ver todos ↓", "ver menos ↑"] },
    stackTitle: { pt: "Minhas Tecnologias", en: "My Tech Stack", es: "Mis Tecnologías" },
    stackSub: { pt: "Stack & ferramentas", en: "Stack & tools", es: "Stack & herramientas" },
    contact: { pt: "Contato", en: "Contact", es: "Contacto" },
    location: { pt: "Localização", en: "Location", es: "Ubicación" },
    city: { pt: "São Paulo, Brasil", en: "São Paulo, Brazil", es: "São Paulo, Brasil" },
    by: { pt: "Desenvolvido por", en: "Developed by", es: "Desarrollado por" },
    versaoPro: { pt: "Modo sério", en: "Serious mode", es: "Modo serio" },
    copied: { pt: "e-mail copiado ✦", en: "email copied ✦", es: "correo copiado ✦" },
    marquee: {
      pt: "back-end | dados | inteligência artificial | liderança | curiosidade | Sistemas de Informação · FIAP | SAP iXp | aprender sempre",
      en: "back-end | data | artificial intelligence | leadership | curiosity | Information Systems · FIAP | SAP iXp | always learning",
      es: "back-end | datos | inteligencia artificial | liderazgo | curiosidad | Sistemas de Información · FIAP | SAP iXp | siempre aprendiendo",
    },
    pageTitle: { pt: "Software Developer", en: "Software Developer", es: "Software Developer" },
  },

  sobre: {
    pt: "Sou estudante de *Sistemas de Informação* e estagiária na *SAP*, com atuação em tecnologia, *automação de processos* e *análise de dados*. Desenvolvo soluções para otimizar fluxos de trabalho, estruturar dados e automatizar análises, utilizando tecnologias como SAP BTP, SAP HANA e PostgreSQL. Exploro aplicações de *Inteligência Artificial* e integração de sistemas para transformar processos em soluções mais eficientes. Fora do trabalho, desenvolvo *projetos próprios* e invisto continuamente em estudos e novas tecnologias para expandir minhas habilidades e conhecimentos.",
    en: "I'm an *Information Systems* student and an intern at *SAP*, working with technology, *process automation* and *data analysis*. I build solutions that optimize workflows, structure data and automate analyses, using technologies such as SAP BTP, SAP HANA and PostgreSQL. I explore *Artificial Intelligence* applications and systems integration to turn processes into more efficient solutions. Outside work, I build *my own projects* and keep investing in studies and new technologies to expand my skills and knowledge.",
    es: "Soy estudiante de *Sistemas de Información* y pasante en *SAP*, con actuación en tecnología, *automatización de procesos* y *análisis de datos*. Desarrollo soluciones para optimizar flujos de trabajo, estructurar datos y automatizar análisis, utilizando tecnologías como SAP BTP, SAP HANA y PostgreSQL. Exploro aplicaciones de *Inteligencia Artificial* e integración de sistemas para transformar procesos en soluciones más eficientes. Fuera del trabajo, desarrollo *proyectos propios* e invierto continuamente en estudios y nuevas tecnologías para ampliar mis habilidades y conocimientos.",
  },

  idiomas: [
    { nome: { pt: "Português", en: "Portuguese", es: "Portugués" }, nivel: { pt: "Nativo", en: "Native", es: "Nativo" }, pct: 100 },
    { nome: { pt: "Inglês", en: "English", es: "Inglés" }, nivel: { pt: "Avançado", en: "Advanced", es: "Avanzado" }, pct: 85 },
    { nome: { pt: "Espanhol", en: "Spanish", es: "Español" }, nivel: { pt: "Básico / Intermediário", en: "Basic / Intermediate", es: "Básico / Intermedio" }, pct: 45 },
  ],

  viagens: [
    { flag: "🇺🇸", titulo: { pt: "EUA · 2023", en: "USA · 2023", es: "EE. UU. · 2023" }, texto: { pt: "Intercâmbio de Robótica na University of San Francisco", en: "Robotics exchange at the University of San Francisco", es: "Intercambio de Robótica en la University of San Francisco" } },
    { flag: "🇮🇹", titulo: { pt: "Itália · 2024", en: "Italy · 2024", es: "Italia · 2024" }, texto: { pt: "Imersão cultural em Roma e no Vaticano", en: "Cultural immersion in Rome and the Vatican", es: "Inmersión cultural en Roma y el Vaticano" } },
    { flag: "🇫🇷", titulo: { pt: "França · 2025", en: "France · 2025", es: "Francia · 2025" }, texto: { pt: "Paris, Lisieux e Versalhes", en: "Paris, Lisieux and Versailles", es: "París, Lisieux y Versalles" } },
  ],

  servicos: [
    {
      titulo: { pt: "DATA ANALYTICS & BUSINESS INTELLIGENCE", en: "DATA ANALYTICS & BUSINESS INTELLIGENCE", es: "DATA ANALYTICS & BUSINESS INTELLIGENCE" },
      descricao: {
        pt: "Transformo grandes volumes de dados em inteligência para tomada de decisão. Desenvolvo análises, dashboards e estruturas de acompanhamento de demanda, utilizando Power BI, Excel e SQL para organizar informações, identificar oportunidades e apoiar estratégias de negócio, com foco em Target Management e Pipeline Analytics.",
        en: "I turn large volumes of data into intelligence for decision-making. I build analyses, dashboards and demand-tracking structures, using Power BI, Excel and SQL to organize information, spot opportunities and support business strategies, with a focus on Target Management and Pipeline Analytics.",
        es: "Transformo grandes volúmenes de datos en inteligencia para la toma de decisiones. Desarrollo análisis, dashboards y estructuras de seguimiento de demanda, utilizando Power BI, Excel y SQL para organizar información, identificar oportunidades y apoyar estrategias de negocio, con foco en Target Management y Pipeline Analytics.",
      },
      tags: ["Power BI", "Excel", "SQL", "SAP HANA", "PostgreSQL"],
    },
    {
      titulo: { pt: "AUTOMATION & ARTIFICIAL INTELLIGENCE", en: "AUTOMATION & ARTIFICIAL INTELLIGENCE", es: "AUTOMATION & ARTIFICIAL INTELLIGENCE" },
      descricao: {
        pt: "Desenvolvo soluções de automação e aplicações de Inteligência Artificial para eliminar processos manuais, integrar sistemas e otimizar fluxos operacionais. Trabalho com estruturas complexas, lógica de programação e integração de ferramentas para aumentar a eficiência e a escalabilidade dos processos.",
        en: "I build automation solutions and Artificial Intelligence applications to eliminate manual processes, integrate systems and optimize operational workflows. I work with complex structures, programming logic and tool integration to increase process efficiency and scalability.",
        es: "Desarrollo soluciones de automatización y aplicaciones de Inteligencia Artificial para eliminar procesos manuales, integrar sistemas y optimizar flujos operativos. Trabajo con estructuras complejas, lógica de programación e integración de herramientas para aumentar la eficiencia y la escalabilidad de los procesos.",
      },
      tags: ["Python", "JavaScript", "APIs", "AI Integration", "Workflow Automation"],
    },
    {
      titulo: { pt: "SYSTEMS & INTERFACE DEVELOPMENT", en: "SYSTEMS & INTERFACE DEVELOPMENT", es: "SYSTEMS & INTERFACE DEVELOPMENT" },
      descricao: {
        pt: "Projeto e desenvolvo interfaces e sistemas internos utilizados pelas equipes de Demand Generation e Sales da SAP. Estruturo ferramentas para centralização de informações, organização de targets, acompanhamento de pipelines e execução de análises, conectando dados, processos e funcionalidades em soluções integradas.",
        en: "I design and build interfaces and internal systems used by SAP's Demand Generation and Sales teams. I structure tools to centralize information, organize targets, track pipelines and run analyses, connecting data, processes and features into integrated solutions.",
        es: "Diseño y desarrollo interfaces y sistemas internos utilizados por los equipos de Demand Generation y Sales de SAP. Estructuro herramientas para centralizar información, organizar targets, dar seguimiento a pipelines y ejecutar análisis, conectando datos, procesos y funcionalidades en soluciones integradas.",
      },
      tags: ["SAP BTP", "SAP HANA", "PostgreSQL", "JavaScript", "SQL", "System Integration"],
    },
  ],

  carreira: [
    {
      cargo: { pt: "SAP iXp Intern — Demand Management", en: "SAP iXp Intern — Demand Management", es: "SAP iXp Intern — Demand Management" },
      org: "SAP",
      anos: ["2026", null],
      descricao: {
        pt: "Estágio no programa iXp da SAP, na área de Demand Management, em São Paulo.",
        en: "Internship in SAP's iXp program, in the Demand Management area, in São Paulo.",
        es: "Pasantía en el programa iXp de SAP, en el área de Demand Management, en São Paulo.",
      },
      // fotos do estágio (aparecem ao lado da experiência)
      fotos: ["assets/sap/sap-logo.jpg", "assets/sap/sap-mesa.jpg"],
    },
    {
      cargo: { pt: "Coordenadora da PASCOM Jovem", en: "Youth Communications Coordinator (PASCOM)", es: "Coordinadora de PASCOM Joven" },
      org: "Santuário N. Sra. de Fátima",
      fotos: ["assets/voluntariado/pascom.jpg"], // foto da equipe
      anos: ["2024", null],
      descricao: {
        pt: "Coordeno a equipe voluntária de comunicação: conteúdo para o Instagram, comunicados e cobertura em foto e vídeo. Criei o sistema que hoje organiza as escalas da equipe.",
        en: "I lead the volunteer communications team: Instagram content, announcements and photo/video coverage. I built the system that now schedules the whole team.",
        es: "Coordino el equipo voluntario de comunicación: contenido para Instagram, comunicados y cobertura en foto y video. Creé el sistema que hoy organiza las escalas del equipo.",
      },
    },
    {
      cargo: { pt: "Voluntária — Acolhimento a crianças", en: "Volunteer — Children's care", es: "Voluntaria — Acogida de niños" },
      org: "Desejando o Bem",
      fotos: ["assets/voluntariado/ong-equipe.jpg", "assets/voluntariado/ong-ciranda.jpg"], // fotos do voluntariado
      anos: ["2025", null],
      descricao: {
        pt: "Recreação e apoio emocional a crianças em situação de vulnerabilidade, organização dos encontros, arrecadação de doações e registro em foto e vídeo.",
        en: "Recreation and emotional support for children in vulnerable situations, organizing gatherings, collecting donations and photo/video coverage.",
        es: "Recreación y apoyo emocional a niños en situación de vulnerabilidad, organización de encuentros, recaudación de donaciones y registro en foto y video.",
      },
    },
  ],

  formacao: [
    {
      curso: { pt: "Bacharelado em Sistemas de Informação", en: "B.Sc. in Information Systems", es: "Licenciatura en Sistemas de Información" },
      org: "FIAP",
      anos: ["2026", "2029"],
      descricao: {
        pt: "Desenvolvimento de software, banco de dados e LLMOps. Projetos como o ARES-AI e a Simulação de Missão em Marte.",
        en: "Software development, databases and LLMOps. Projects such as ARES-AI and the Mars Mission Simulation.",
        es: "Desarrollo de software, bases de datos y LLMOps. Proyectos como ARES-AI y la Simulación de Misión a Marte.",
      },
      destaque: { pt: "🥈 2º lugar na RoboCup — FIAP NEXT 2026", en: "🥈 2nd place at RoboCup — FIAP NEXT 2026", es: "🥈 2.º lugar en la RoboCup — FIAP NEXT 2026" },
    },
    {
      curso: { pt: "Intercâmbio — Curso de Robótica", en: "Exchange — Robotics Course", es: "Intercambio — Curso de Robótica" },
      org: "University of San Francisco",
      anos: ["2023", ""],
      descricao: { pt: "Califórnia, EUA.", en: "California, USA.", es: "California, EE. UU." },
    },
    {
      curso: { pt: "Ensino Médio", en: "High School", es: "Educación Secundaria" },
      org: "Liceo Santo Amaro Abade",
      anos: ["2023", "2025"],
      descricao: { pt: "", en: "", es: "" },
    },
  ],

  // imagem: coloque a foto em assets/projetos/ e escreva o caminho aqui
  projetos: [
    {
      titulo: "Pascom Fátima — VMS",
      categoria: { pt: "Sistema web · Em produção", en: "Web system · In production", es: "Sistema web · En producción" },
      stats: [["30+", { pt: "voluntários", en: "volunteers", es: "voluntarios" }], ["47", { pt: "testes automáticos", en: "automated tests", es: "pruebas automáticas" }]],
      descricao: {
        pt: "Substituiu a escala no papel e no WhatsApp: escalas em rodízio, app instalável com notificações, liturgia automática e relatórios — por menos de US$ 5/mês.",
        en: "Replaced paper and WhatsApp schedules: rotating rosters, installable app with notifications, automatic liturgy and reports — for under US$5/month.",
        es: "Reemplazó la escala en papel y WhatsApp: turnos rotativos, app instalable con notificaciones, liturgia automática e informes — por menos de US$5/mes.",
      },
      tech: ["java", "spring", "postgresql", "javascript", "gemini", "junit"],
      github: "https://github.com/AnaBia-Kurihara/pascom-api-gestao-projetos", site: "", imagem: "assets/projetos/pascom.jpg", foco: "left top", emoji: "⛪",
    },
    {
      titulo: "Blocktron",
      categoria: { pt: "Robótica · RoboCup FIAP NEXT", en: "Robotics · RoboCup FIAP NEXT", es: "Robótica · RoboCup FIAP NEXT" },
      stats: [["🥈", { pt: "2º lugar RoboCup", en: "2nd place RoboCup", es: "2.º lugar RoboCup" }], ["4", { pt: "pessoas no time", en: "team members", es: "en el equipo" }]],
      descricao: {
        pt: "Robô de batalha de balões com estética LEGO, feito com Arduino, sensores, LEDs e motores. Passamos pelas eliminatórias e subimos ao pódio no NEXT 2026.",
        en: "A LEGO-style balloon battle robot built with Arduino, sensors, LEDs and motors. We made it through the qualifiers and onto the podium at NEXT 2026.",
        es: "Robot de batalla de globos con estética LEGO, hecho con Arduino, sensores, LEDs y motores. Superamos las eliminatorias y subimos al podio en NEXT 2026.",
      },
      tech: ["arduino", "cplusplus", "html", "css"],
      github: "https://github.com/AnaBia-Kurihara/site-robo-lego", site: "https://anabia-kurihara.github.io/site-robo-lego/", imagem: "assets/projetos/blocktron.jpg", foco: "center 62%", emoji: "🤖",
    },
    {
      titulo: "Bijelo",
      categoria: { pt: "Assistente pessoal com IA", en: "AI personal assistant", es: "Asistente personal con IA" },
      stats: [["Mac Mini", { pt: "servidor próprio", en: "self-hosted", es: "servidor propio" }]],
      descricao: {
        pt: "Assistente com Claude integrado ao Telegram, rodando num Mac Mini, com memória contextual, monitoramento de vagas e curadoria de notícias.",
        en: "A Claude-powered assistant on Telegram, running on a Mac Mini, with contextual memory, job monitoring and news curation.",
        es: "Asistente con Claude integrado a Telegram, corriendo en un Mac Mini, con memoria contextual, monitoreo de vacantes y curaduría de noticias.",
      },
      tech: ["claude", "telegram", "python"],
      github: "", site: "", imagem: "assets/projetos/bijelo.jpg", foco: "center top", emoji: "✨",
    },
    {
      titulo: "ARES-AI",
      categoria: { pt: "Landing page · FIAP", en: "Landing page · FIAP", es: "Landing page · FIAP" },
      stats: [],
      descricao: {
        pt: "Site do projeto que propõe produção autônoma de água, oxigênio e combustível em Marte.",
        en: "Website for a project proposing autonomous production of water, oxygen and fuel on Mars.",
        es: "Sitio del proyecto que propone la producción autónoma de agua, oxígeno y combustible en Marte.",
      },
      tech: ["html", "css", "javascript"],
      github: "https://github.com/AnaBia-Kurihara/site-projeto-espacial", site: "https://anabia-kurihara.github.io/site-projeto-espacial/", imagem: "assets/projetos/ares-ai.jpg", foco: "left center", emoji: "🚀",
    },
    {
      titulo: { pt: "Missão em Marte", en: "Mars Mission", es: "Misión a Marte" },
      categoria: { pt: "Simulação em Java · FIAP", en: "Java simulation · FIAP", es: "Simulación en Java · FIAP" },
      stats: [],
      descricao: {
        pt: "Simula a produção de combustível e água numa base marciana com CO₂ e hidrogênio locais, validando o abastecimento de foguetes e da estufa.",
        en: "Simulates fuel and water production at a Martian base from local CO₂ and hydrogen, validating rocket refueling and the greenhouse.",
        es: "Simula la producción de combustible y agua en una base marciana con CO₂ e hidrógeno locales, validando el abastecimiento de cohetes y del invernadero.",
      },
      tech: ["java"],
      github: "https://github.com/AnaBia-Kurihara/sistema-de-simulacao", site: "", imagem: "assets/projetos/missao-marte.jpg", foco: "left top", emoji: "🪐",
    },
    {
      titulo: "TechStore SQL Analysis",
      categoria: { pt: "Análise de dados", en: "Data analysis", es: "Análisis de datos" },
      stats: [],
      descricao: {
        pt: "Análise de vendas em SQL simulando um e-commerce de eletrônicos, com dashboard em Excel.",
        en: "SQL sales analysis of a simulated electronics e-commerce, with an Excel dashboard.",
        es: "Análisis de ventas en SQL simulando un e-commerce de electrónicos, con dashboard en Excel.",
      },
      tech: ["sql", "sqlite", "excel"],
      github: "https://github.com/AnaBia-Kurihara/techstore-sql-analysis", site: "", imagem: "assets/projetos/techstore-sql.jpg", foco: "left top", emoji: "📊",
    },
    {
      titulo: "Media Manager",
      categoria: { pt: "Java · POO", en: "Java · OOP", es: "Java · POO" },
      stats: [],
      descricao: {
        pt: "CLI para gerenciar músicas e podcasts com herança, polimorfismo, interfaces, playlist, classificação e persistência em arquivo.",
        en: "CLI to manage music and podcasts using inheritance, polymorphism, interfaces, playlists, sorting and file persistence.",
        es: "CLI para gestionar música y podcasts con herencia, polimorfismo, interfaces, playlists, clasificación y persistencia en archivo.",
      },
      tech: ["java"],
      github: "https://github.com/AnaBia-Kurihara/media-manager-poo", site: "", imagem: "assets/projetos/media-manager.jpg", foco: "center 40%", emoji: "🎧",
    },
    {
      titulo: "Pong",
      categoria: { pt: "Jogo · JavaScript", en: "Game · JavaScript", es: "Juego · JavaScript" },
      stats: [],
      descricao: {
        pt: "O clássico Pong recriado com JavaScript e p5.js — dá para jogar no navegador.",
        en: "The classic Pong rebuilt with JavaScript and p5.js — playable in the browser.",
        es: "El clásico Pong recreado con JavaScript y p5.js — se puede jugar en el navegador.",
      },
      tech: ["javascript", "p5"],
      github: "https://github.com/AnaBia-Kurihara/pong-p5js", site: "https://anabia-kurihara.github.io/pong-p5js/", imagem: "assets/projetos/pong.jpg", emoji: "🏓",
    },
  ],

  numeros: [
    { valor: 21, sufixo: "", label: { pt: "certificações", en: "certifications", es: "certificaciones" } },
    { valor: 70, sufixo: "h+", label: { pt: "de trilhas de SQL", en: "of SQL tracks", es: "de rutas de SQL" } },
    { valor: 8, sufixo: "", label: { pt: "projetos no GitHub", en: "GitHub projects", es: "proyectos en GitHub" } },
    { valor: 825, sufixo: "+", label: { pt: "seguidores no LinkedIn", en: "LinkedIn followers", es: "seguidores en LinkedIn" } },
  ],

  certificados: [
    // nomes iguais aos do LinkedIn (Licenças e certificados)
    {
      grupo: { pt: "SQL & Bancos de dados", en: "SQL & Databases", es: "SQL & Bases de datos" }, emissor: "Alura", icone: "🗄️",
      itens: ["Conhecendo SQL", "Praticando SQL", "Realizando consultas com SQL: Joins, Views e transações", "Praticando SQL: entendendo funções de string", "Praticando SQL: trabalhando com funções de Data", "Praticando SQL: entendendo funções numéricas", "Praticando SQL: funções de agregação", "SQLite Online: executando consultas SQL"],
    },
    {
      grupo: { pt: "Java & Programação", en: "Java & Programming", es: "Java & Programación" }, emissor: "Alura", icone: "☕",
      itens: ["Java: criando a sua primeira aplicação", "Java - Orientação a objeto", "Java: trabalhando com listas e coleções de dados", "Lógica de programação", "Começando em Programação", "Pensamento computacional"],
    },
    {
      grupo: { pt: "Dados, Web & Ferramentas", en: "Data, Web & Tools", es: "Datos, Web & Herramientas" }, emissor: "Alura", icone: "📊",
      itens: ["Python para Dados", "Excel: Dominando editor de planilhas", "Funções com Excel: Operações e filtros", "HTML e CSS", "Internet"],
    },
    {
      grupo: { pt: "Formação FIAP", en: "FIAP Courses", es: "Formación FIAP" }, emissor: "FIAP", icone: "🎓",
      itens: ["Comunicação", "Formação Social e Sustentabilidade"],
    },
  ],

  tecnologias: ["java", "python", "javascript", "sql", "html", "css", "spring", "postgresql", "sqlite", "junit", "react", "claude", "gemini", "telegram", "git", "github", "excel", "arduino", "railway", "p5"],
};
