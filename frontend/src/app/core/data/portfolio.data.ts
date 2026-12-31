import {
  EducationItem,
  ExperienceItem,
  LocalizedText,
  NavItem,
  ProfileCardItem,
  ProjectItem,
  ResourceLinkItem,
  ServiceItem,
  SocialLinkItem,
  TechTab,
  VolunteeringItem,
} from '../models/portfolio.models';

export const PROFILE_IMAGE_URL = 'img/wesley-hero.jpg';
export const CV_FILE_PATH = 'assets/Curriculo_Wesley_Oliveira.pdf';
export const CONTACT_EMAIL = 'wesleyoliveira@tutamail.com';

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: { pt: 'Sobre', en: 'About' } },
  { id: 'services', label: { pt: 'Serviços', en: 'Services' } },
  { id: 'projects', label: { pt: 'Projetos & Tech', en: 'Projects & Tech' } },
  { id: 'profiles', label: { pt: 'Perfis', en: 'Profiles' } },
  { id: 'experience', label: { pt: 'Experiência', en: 'Experience' } },
];

export const UI_COPY: Record<string, LocalizedText> = {
  topStatus: {
    pt: 'Desenvolvedor Full Stack • Java • Spring Boot • Angular',
    en: 'Full Stack Developer • Java • Spring Boot • Angular',
  },
  contactBtn: {
    pt: 'Contato',
    en: 'Contact Me',
  },
  heroIntroPrefix: {
    pt: 'Olá, eu sou',
    en: 'Hi, I am',
  },
  heroCredentials: {
    pt: 'Mais de 2 anos de experiência em desenvolvimento Full Stack — Java 21, Spring Boot 3, Angular 20, React, TypeScript & Linux.',
    en: '2+ years of Full Stack development experience — Java 21, Spring Boot 3, Angular 20, React, TypeScript & Linux.',
  },
  heroHighlight: {
    pt: 'Aberto a oportunidades como Desenvolvedor (presencial ou remoto)',
    en: 'Open to Software Developer opportunities (on-site or remote)',
  },
  readCv: {
    pt: 'Ler CV',
    en: 'Read CV',
  },
  downloadCv: {
    pt: 'Baixar CV',
    en: 'Download CV',
  },
  aboutHeading: {
    pt: 'Sobre Mim',
    en: 'About Me',
  },
  aboutParagraph1: {
    pt: 'Meu nome é Wesley Alves Oliveira. Sou Analista e Desenvolvedor Full Stack com mais de dois anos de experiência criando soluções eficientes, seguras e com impacto social — atuando com Angular, React, TypeScript, Bun, Java, Spring Boot e servidores Linux.',
    en: 'My name is Wesley Alves Oliveira. I am a Systems Analyst and Full Stack Developer with over two years of experience building efficient, secure, socially impactful solutions across Angular, React, TypeScript, Bun, Java, Spring Boot, and Linux servers.',
  },
  aboutParagraph2: {
    pt: 'Trabalho orientado a arquiteturas sólidas (Clean Code, CI/CD e TDD), também possuo base em Ruby e sou educador bilíngue voluntário. Acredito na tecnologia como ferramenta de transformação social e busco evoluir em times diversos rumo à liderança técnica.',
    en: 'I focus on solid engineering standards (Clean Code, CI/CD, and TDD), also bring complementary Ruby backend experience, and volunteer as a bilingual educator. I believe in technology as a driver of social transformation and aim to grow in diverse teams toward technical leadership.',
  },
  aboutCvNote: {
    pt: 'Veja mais detalhes no meu CV acima.',
    en: 'Read more in my CV up there.',
  },
  servicesTitle: {
    pt: 'O que eu faço',
    en: 'All Services',
  },
  servicesLead: {
    pt: 'Atuação Full Stack do mapeamento de regras de negócio e prototipagem UX até interfaces Angular/React, APIs Spring Boot e CI/CD.',
    en: 'Full Stack delivery from business-rule mapping and UX prototyping to Angular/React interfaces, Spring Boot APIs, and CI/CD.',
  },
  projectsTitle: {
    pt: 'Projetos & Tech',
    en: 'Projects & Tech',
  },
  projectsLead: {
    pt: 'Destaques recentes, repositórios abertos e as principais tecnologias que aplico no dia a dia.',
    en: 'Recent highlights, open repositories, and the core technologies I use day to day.',
  },
  githubRepo: {
    pt: 'GitHub Repo',
    en: 'GitHub Repo',
  },
  viewDemo: {
    pt: 'Ver Demo',
    en: 'Live Demo',
  },
  viewDetails: {
    pt: 'Detalhes',
    en: 'Details',
  },
  allProjects: {
    pt: 'Todos',
    en: 'All',
  },
  mostUsedTech: {
    pt: 'Tecnologias Mais Usadas',
    en: 'Most Used Technologies',
  },
  profilesTitle: {
    pt: 'Meus Perfis',
    en: 'My Profiles',
  },
  profilesLead: {
    pt: 'Acompanhe meu código, conexões profissionais e materiais técnicos nas principais plataformas.',
    en: 'Follow my code, professional network, and technical materials across platforms.',
  },
  viewProfile: {
    pt: 'Ver Perfil',
    en: 'View Profile',
  },
  experienceTitle: {
    pt: 'Experiência Profissional',
    en: 'Professional Experience',
  },
  experienceLead: {
    pt: 'Mais de 2 anos de atuação em desenvolvimento Full Stack, frontend web, análise de requisitos, prototipagem UX e infraestrutura.',
    en: 'Over 2 years of hands-on work across Full Stack development, web frontend, requirements analysis, UX prototyping, and infrastructure.',
  },
  educationTitle: {
    pt: 'Formação Acadêmica',
    en: 'Education',
  },
  volunteeringTitle: {
    pt: 'Voluntariado & Liderança',
    en: 'Volunteering & Leadership',
  },
  feedbackTitle: {
    pt: 'Envie um Feedback',
    en: 'Give A Feedback',
  },
  feedbackNameLabel: {
    pt: 'Nome',
    en: 'Name',
  },
  feedbackNamePlaceholder: {
    pt: 'Digite seu nome...',
    en: 'Enter your name...',
  },
  feedbackEmailLabel: {
    pt: 'E-mail',
    en: 'Email',
  },
  feedbackEmailPlaceholder: {
    pt: 'Digite seu e-mail...',
    en: 'Enter your email...',
  },
  feedbackMsgLabel: {
    pt: 'Mensagem',
    en: 'Message',
  },
  feedbackMsgPlaceholder: {
    pt: 'Escreva seu feedback ou proposta...',
    en: 'Enter your feedback or message...',
  },
  feedbackSubmit: {
    pt: 'Enviar',
    en: 'Submit',
  },
  feedbackSuccessTitle: {
    pt: 'Feedback registrado!',
    en: 'Feedback received!',
  },
  feedbackSuccessBody: {
    pt: 'Obrigado pela mensagem. Como esta versão ainda é 100% estática, você também pode disparar diretamente no seu cliente de e-mail abaixo:',
    en: 'Thanks for reaching out! Since this version is currently 100% static, you can also send it directly via your email client below:',
  },
  openEmailClient: {
    pt: 'Abrir no aplicativo de e-mail',
    en: 'Open in email app',
  },
  sendAnother: {
    pt: 'Enviar outra mensagem',
    en: 'Send another message',
  },
  followMeTitle: {
    pt: 'ACOMPANHE',
    en: 'FOLLOW ME',
  },
  followMeSub: {
    pt: 'para mais projetos e conteúdos...',
    en: 'for more projects & dev content...',
  },
  copyEmail: {
    pt: 'Copiar',
    en: 'Copy',
  },
  copied: {
    pt: 'Copiado!',
    en: 'Copied!',
  },
  topResourcesTitle: {
    pt: 'PRINCIPAIS RECURSOS',
    en: 'TOP RESOURCES',
  },
  projectHighlightsTitle: {
    pt: 'Principais destaques',
    en: 'Key highlights',
  },
  closeModal: {
    pt: 'Fechar',
    en: 'Close',
  },
  copyright: {
    pt: 'Wesley Alves Oliveira (Akin Dev) — Todos os direitos reservados.',
    en: 'Wesley Alves Oliveira (Akin Dev) — All rights reserved.',
  },
};

export const HERO_SPECIALTIES: LocalizedText[] = [
  { pt: 'DESENVOLVEDOR FULL STACK,', en: 'FULL STACK DEVELOPER,' },
  { pt: 'JAVA & SPRING BOOT,', en: 'JAVA & SPRING BOOT,' },
  { pt: 'ANGULAR & TYPESCRIPT,', en: 'ANGULAR & TYPESCRIPT,' },
  { pt: 'REACT, BUN & VITE,', en: 'REACT, BUN & VITE,' },
  { pt: 'CLEAN CODE, CI/CD & UX', en: 'CLEAN CODE, CI/CD & UX' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'frontend',
    icon: '</>',
    category: { pt: 'DESENVOLVIMENTO FRONTEND', en: 'FRONTEND DEVELOPMENT' },
    title: {
      pt: 'ANGULAR, REACT & TYPESCRIPT',
      en: 'ANGULAR, REACT & TYPESCRIPT',
    },
    description: {
      pt: 'Componentes reutilizáveis, modais e padronização com UI-Kit em Angular 20, aplicações web financeiras com React, Bun, Vite e React Router, além de landing pages focadas em conversão e UX.',
      en: 'Reusable components, modals, and UI-Kit alignment in Angular 20, financial web apps with React, Bun, Vite, and React Router, plus conversion-focused UX landing pages.',
    },
  },
  {
    id: 'backend',
    icon: '◈',
    category: { pt: 'ENGENHARIA BACKEND', en: 'BACKEND ENGINEERING' },
    title: {
      pt: 'JAVA 21, SPRING BOOT 3 & APIS',
      en: 'JAVA 21, SPRING BOOT 3 & APIS',
    },
    description: {
      pt: 'Integração e desenvolvimento de APIs REST, mapeamento de endpoints e regras de negócio com Java 21 e Spring Boot 3, aplicando Clean Code, TDD, pipelines CI/CD e conhecimentos complementares em Ruby.',
      en: 'REST API development and integration, endpoint and business-rule mapping with Java 21 and Spring Boot 3, applying Clean Code, TDD, CI/CD pipelines, plus complementary Ruby knowledge.',
    },
    featured: true,
  },
  {
    id: 'qa-infra',
    icon: '⚙',
    category: { pt: 'ANÁLISE, UX & INFRA', en: 'ANALYSIS, UX & INFRA' },
    title: {
      pt: 'REGRAS DE NEGÓCIO, UX & LINUX',
      en: 'BUSINESS RULES, UX & LINUX',
    },
    description: {
      pt: 'Levantamento de requisitos, Kanban/Trello, wireframes e protótipos de alta fidelidade (Figma, Penpot, Adobe XD, Astah UML), servidores Linux, n8n, NextCloud e validação contínua.',
      en: 'Requirements analysis, Kanban/Trello tracking, high-fidelity prototypes (Figma, Penpot, Adobe XD, Astah UML), Linux servers, n8n, NextCloud, and continuous validation.',
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'epicus-3d',
    emoji: '🧊',
    category: { pt: 'Full Stack • Web & Android', en: 'Full Stack • Web & Android' },
    subtitle: {
      pt: 'Marketplace de Impressão 3D (Em andamento)',
      en: '3D Printing Marketplace (In Progress)',
    },
    thumbnailCaption: {
      pt: 'EPICUS 3D Prints — Marketplace 3D (Node.js, Express & MongoDB)',
      en: 'EPICUS 3D Prints — 3D Marketplace (Node.js, Express & MongoDB)',
    },
    title: {
      pt: 'EPICUS 3D Prints',
      en: 'EPICUS 3D Prints',
    },
    description: {
      pt: 'Marketplace em desenvolvimento para venda de peças impressas em 3D com versões Web e Android. Back-end em Node.js, Express.js e MongoDB, testado na prática por alunos de curso introdutório de programação.',
      en: 'Active marketplace application for selling 3D-printed parts across Web and Android. Back-end powered by Node.js, Express.js, and MongoDB, tested in practice by introductory programming students.',
    },
    highlights: [
      {
        pt: 'Back-end RESTful estruturado em Node.js, Express.js e MongoDB.',
        en: 'RESTful back-end built with Node.js, Express.js, and MongoDB.',
      },
      {
        pt: 'Arquitetura multiplataforma pensada para experiências Web e Android.',
        en: 'Cross-platform product experience spanning Web and Android.',
      },
      {
        pt: 'Validação real de fluxos e usabilidade com alunos de programação.',
        en: 'Real-world flow and usability testing with programming students.',
      },
    ],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Android', 'Web'],
    demoUrl: 'https://akinonnim.github.io/EPICUS-3D-PRINTS/',
    repoUrl: 'https://github.com/akinonnim/EPICUS-3D-PRINTS',
  },
  {
    id: 'portfolio',
    emoji: '🖥️',
    category: { pt: 'Angular 21 + PrimeNG', en: 'Angular 21 + PrimeNG' },
    subtitle: {
      pt: 'Portfólio Interativo em Monorepo',
      en: 'Interactive Monorepo Portfolio',
    },
    thumbnailCaption: {
      pt: 'Portfólio Interativo — Angular 21, PrimeNG & Tema Terroso',
      en: 'Interactive Portfolio — Angular 21, PrimeNG & Earthy Theme',
    },
    title: {
      pt: 'Portfólio & Currículo Interativo',
      en: 'Interactive Portfolio & Resume',
    },
    description: {
      pt: 'Aplicação web em Angular 21 + PrimeNG com Standalone Components, Signals, tema claro/escuro, idioma PT/EN, explorador de tecnologias, modo terminal e formulário de feedback.',
      en: 'Angular 21 + PrimeNG web application built with Standalone Components, Signals, light/dark theme, PT/EN i18n, tech explorer, terminal mode, and reactive feedback form.',
    },
    highlights: [
      {
        pt: 'Monorepo preparado para integração futura com API REST em Java 21 / Spring Boot 3.',
        en: 'Monorepo structured for seamless future Java 21 / Spring Boot 3 REST API integration.',
      },
      {
        pt: 'Alternância instantânea de idioma e tema com persistência em localStorage.',
        en: 'Instant language and theme switching persisted in localStorage.',
      },
      {
        pt: 'Deploy automatizado via GitHub Actions para GitHub Pages.',
        en: 'Automated GitHub Actions build and deployment to GitHub Pages.',
      },
    ],
    stack: ['Angular', 'PrimeNG', 'TypeScript', 'CSS3'],
    demoUrl: 'https://akinonnim.github.io/selfsite',
    repoUrl: 'https://github.com/akinonnim/selfsite',
  },
  {
    id: 'etec-dsn',
    emoji: '🏫',
    category: { pt: 'Frontend Web App', en: 'Frontend Web App' },
    subtitle: {
      pt: 'Landing Page Institucional',
      en: 'Institutional Landing Page',
    },
    thumbnailCaption: {
      pt: 'Landing Page DSN — Etec de Embu das Artes',
      en: 'DSN Landing Page — Etec de Embu das Artes',
    },
    title: {
      pt: 'Landing Page DSN - Etec de Embu',
      en: 'DSN Landing Page - Etec de Embu',
    },
    description: {
      pt: 'Aplicação frontend de divulgação do curso técnico em Desenvolvimento de Sistemas da Etec de Embu das Artes, construída com HTML5, CSS3 e JavaScript.',
      en: 'Frontend application presenting the Systems Development technical course at Etec de Embu das Artes, crafted with HTML5, CSS3, and JavaScript.',
    },
    highlights: [
      {
        pt: 'Apresentação estruturada da grade curricular e diferenciais do curso.',
        en: 'Structured presentation of curriculum and course highlights.',
      },
      {
        pt: 'Layout responsivo leve publicado no GitHub Pages.',
        en: 'Lightweight responsive layout live on GitHub Pages.',
      },
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Claude AI'],
    demoUrl: 'https://akinonnim.github.io/Course-Presentationv2/',
    repoUrl: 'https://github.com/akinonnim/Course-Presentationv2',
  },
  {
    id: 'java-roadmap',
    emoji: '📚',
    category: { pt: 'Java Backend Study', en: 'Java Backend Study' },
    subtitle: {
      pt: 'Roadmap & Biblioteca Java',
      en: 'Java Roadmap & Library',
    },
    thumbnailCaption: {
      pt: 'Biblioteca Pessoal Java & Spring Backend',
      en: 'Personal Java & Spring Backend Library',
    },
    title: {
      pt: 'Biblioteca Pessoal Java',
      en: 'Personal Java Library',
    },
    description: {
      pt: 'Repositório documental e prático focado na linguagem Java, orientação a objetos, Clean Code e ecossistema Spring Boot para desenvolvimento backend.',
      en: 'Hands-on study and documentation repository covering Java fundamentals, OOP, Clean Code, and the Spring Boot backend ecosystem.',
    },
    highlights: [
      {
        pt: 'Trilha organizada de estudos práticos com exemplos em Java e Spring Boot.',
        en: 'Organized practical study path with Java and Spring Boot code examples.',
      },
      {
        pt: 'Base de referência para construção de APIs REST escaláveis e testáveis.',
        en: 'Reference foundation for building scalable, testable REST APIs.',
      },
    ],
    stack: ['Java', 'Spring', 'IntelliJ'],
    repoUrl: 'https://github.com/akinonnim/RoadMap-Pessoal---JAVA-BACKEND',
  },
];

export const TECH_TABS: TechTab[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      {
        id: 'ng-signals',
        name: 'Angular 20+ & PrimeNG',
        shortCode: 'NG',
        description: {
          pt: 'Desenvolvimento de componentes reutilizáveis, modais, Signals e padronização com UI-Kit e PrimeNG em aplicações corporativas.',
          en: 'Building reusable components, modals, Signals, and UI-Kit / PrimeNG interfaces in enterprise applications.',
        },
      },
      {
        id: 'react-core',
        name: 'React & React Router',
        shortCode: 'RE',
        description: {
          pt: 'Criação de 8+ funcionalidades financeiras com React, Bun, componentização, SOLID, rotas dinâmicas e lazy loading.',
          en: 'Built 8+ financial features using React, Bun, componentization, SOLID, dynamic routing, and lazy loading.',
        },
      },
      {
        id: 'typescript',
        name: 'TypeScript, JS & jQuery',
        shortCode: 'TS',
        description: {
          pt: 'Tipagem estática ponta a ponta com TypeScript e domínio de JavaScript moderno e jQuery para manutenção e evolução web.',
          en: 'End-to-end static typing with TypeScript alongside modern JavaScript and jQuery for web evolution.',
        },
      },
      {
        id: 'html-css',
        name: 'HTML5, CSS3, Bun & Vite',
        shortCode: 'UI',
        description: {
          pt: 'Interfaces responsivas e semânticas com HTML5/CSS3, Vuetify/Bootstrap e builds ultrarrápidos com Bun e Vite.',
          en: 'Responsive, semantic HTML5/CSS3 interfaces paired with Vuetify/Bootstrap and fast Bun/Vite tooling.',
        },
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: [
      {
        id: 'java-lang',
        name: 'Java 21 & Spring Boot 3',
        shortCode: 'JV',
        description: {
          pt: 'Desenvolvimento de APIs REST, mapeamento de endpoints e regras de negócio em Java 21 e Spring Boot 3.',
          en: 'REST API development, endpoint mapping, and business rules built with Java 21 and Spring Boot 3.',
        },
      },
      {
        id: 'hex-tdd',
        name: 'Arq. Hexagonal, TDD & SOLID',
        shortCode: 'HX',
        description: {
          pt: 'Aplicação prática de Arquitetura Hexagonal, Clean Code, princípios SOLID e desenvolvimento guiado a testes (TDD).',
          en: 'Hands-on application of Hexagonal Architecture, Clean Code, SOLID principles, and Test-Driven Development (TDD).',
        },
      },
      {
        id: 'node-express',
        name: 'Node.js & Express.js',
        shortCode: 'ND',
        description: {
          pt: 'Construção de APIs backend em Node.js e Express.js, aplicados no marketplace EPICUS 3D Prints e serviços web.',
          en: 'Building Node.js and Express.js backend APIs, powering the EPICUS 3D Prints marketplace and web services.',
        },
      },
      {
        id: 'csharp',
        name: 'Ruby & PHP',
        shortCode: 'RB',
        description: {
          pt: 'Conhecimento complementar em Ruby para backend e vivência em plataforma EaD construída em PHP (500+ usuários simultâneos).',
          en: 'Complementary Ruby backend skills and practical experience with a PHP e-learning platform (500+ concurrent users).',
        },
      },
    ],
  },
  {
    id: 'database',
    label: 'Dados',
    items: [
      {
        id: 'postgres-sql',
        name: 'PostgreSQL',
        shortCode: 'PG',
        description: {
          pt: 'Modelagem relacional, consultas otimizadas e liderança de grupo de estudos de PostgreSQL para 12 colegas.',
          en: 'Relational modeling, query tuning, and leading a PostgreSQL study group for 12 peers.',
        },
      },
      {
        id: 'sql-rel',
        name: 'SQL Server & MySQL',
        shortCode: 'SQ',
        description: {
          pt: 'Experiência com bancos relacionais SQL Server e MySQL para persistência transacional e integridade de dados.',
          en: 'Experience with SQL Server and MySQL relational databases for transactional persistence and data integrity.',
        },
      },
      {
        id: 'mongodb',
        name: 'MongoDB',
        shortCode: 'MG',
        description: {
          pt: 'Banco NoSQL orientado a documentos utilizado no backend do projeto EPICUS 3D Prints com Node.js e Express.',
          en: 'Document-oriented NoSQL database powering the EPICUS 3D Prints backend with Node.js and Express.',
        },
      },
    ],
  },
  {
    id: 'infra',
    label: 'Cloud & Infra',
    items: [
      {
        id: 'aws',
        name: 'AWS Cloud',
        shortCode: 'AW',
        description: {
          pt: 'Fundamentos de computação em nuvem com certificação AWS Foundations e boas práticas para deploy em nuvem.',
          en: 'Cloud computing fundamentals backed by AWS Foundations certification and cloud deployment practices.',
        },
      },
      {
        id: 'docker',
        name: 'Docker & NextCloud',
        shortCode: 'DK',
        description: {
          pt: 'Containerização de serviços com Docker, administração de NextCloud e rotinas de backups automatizados.',
          en: 'Service containerization with Docker, NextCloud administration, and automated backup routines.',
        },
      },
      {
        id: 'jenkins-cicd',
        name: 'Jenkins, Git & CI/CD',
        shortCode: 'CI',
        description: {
          pt: 'Pipelines automatizados de integração e entrega contínua (CI/CD) com Jenkins, GitHub Actions e Git.',
          en: 'Automated CI/CD pipelines with Jenkins, GitHub Actions, and Git workflows.',
        },
      },
      {
        id: 'linux',
        name: 'Linux, SSH & n8n',
        shortCode: 'LX',
        description: {
          pt: 'Deploy e manutenção de servidores Linux via SSH (99,5% de disponibilidade) e automações de fluxos com n8n.',
          en: 'Linux server deployment and maintenance over SSH (99.5% uptime) plus workflow automation with n8n.',
        },
      },
    ],
  },
  {
    id: 'design',
    label: 'UX & Agilidade',
    items: [
      {
        id: 'figma',
        name: 'Figma, Penpot & Adobe XD',
        shortCode: 'FG',
        description: {
          pt: 'Protótipos de alta fidelidade e Design Thinking que reduziram retrabalho em 30% no alinhamento entre produto e dev.',
          en: 'High-fidelity prototyping and Design Thinking that reduced rework by 30% across product and engineering.',
        },
      },
      {
        id: 'uml',
        name: 'Astah UML & Requisitos',
        shortCode: 'UM',
        description: {
          pt: 'Mapeamento de regras de negócio, levantamento de requisitos e diagramas de sistema em Astah UML.',
          en: 'Business-rule mapping, requirements gathering, and system modeling in Astah UML.',
        },
      },
      {
        id: 'qa',
        name: 'Scrum, Kanban & QA',
        shortCode: 'QA',
        description: {
          pt: 'Gestão ágil com Scrum, Kanban e Trello, validação contínua e ponte entre clientes e times de desenvolvimento.',
          en: 'Agile delivery with Scrum, Kanban, and Trello, continuous QA validation, and stakeholder alignment.',
        },
      },
    ],
  },
];

export const PROFILES: ProfileCardItem[] = [
  {
    id: 'github',
    platform: 'GitHub',
    icon: '🐙',
    metricValue: 'Open Source',
    metricLabel: {
      pt: 'Java • Angular • React • Estudos',
      en: 'Java • Angular • React • Studies',
    },
    handle: '@akinOnnim',
    subLabel: {
      pt: 'Repositórios públicos e projetos',
      en: 'Public repositories & projects',
    },
    url: 'https://github.com/akinOnnim',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    icon: '💼',
    metricValue: '2+ Anos',
    metricLabel: {
      pt: 'Full Stack • Java • Angular • React',
      en: 'Full Stack • Java • Angular • React',
    },
    handle: 'wesley-g-oliveira',
    subLabel: {
      pt: 'Trajetória completa e certificações',
      en: 'Full career history & certifications',
    },
    url: 'https://www.linkedin.com/in/wesley-g-oliveira/',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'cast',
    yearLabel: '2026',
    role: { pt: 'Trainee — Full Stack', en: 'Trainee — Full Stack' },
    company: 'CAST',
    period: { pt: 'Ago 2026 – Atual', en: 'Aug 2026 – Present' },
    location: 'Belo Horizonte/MG',
    summary: {
      pt: 'Desenvolvimento de componentes reutilizáveis e modais em Angular 20 alinhados ao UI-Kit, integração de APIs REST e mapeamento de endpoints e regras de negócio em Spring Boot 3 com Clean Code e pipelines CI/CD.',
      en: 'Building reusable components and modals in Angular 20 aligned to the UI-Kit, REST API integration, and backend endpoint/business-rule mapping in Spring Boot 3 following Clean Code and CI/CD pipelines.',
    },
    highlights: [
      {
        pt: 'Padronização visual de UI e agilidade nas entregas com Angular 20.',
        en: 'UI visual standardization and delivery agility with Angular 20.',
      },
      {
        pt: 'Endpoints e regras de negócio em Java 21 / Spring Boot 3 com CI/CD.',
        en: 'Backend endpoints and business rules in Java 21 / Spring Boot 3 with CI/CD.',
      },
    ],
    technologies: ['Java 21', 'Spring Boot 3', 'Angular 20', 'REST APIs', 'CI/CD'],
  },
  {
    id: 'ipe-bank',
    yearLabel: '2025',
    role: {
      pt: 'Desenvolvedor Júnior (React, Bun, Vite)',
      en: 'Junior Developer (React, Bun, Vite)',
    },
    company: 'Ipê Bank',
    period: { pt: 'Abr 2025 – Nov 2025', en: 'Apr 2025 – Nov 2025' },
    location: 'Barueri/SP',
    summary: {
      pt: 'Desenvolvimento e manutenção de funcionalidades para aplicações web financeiras com React, TypeScript, Vite, Bun e React Router, além de protótipos de alta fidelidade (Figma, Penpot, Adobe XD) e diagramas UML.',
      en: 'Developed and maintained features for financial web applications using React, TypeScript, Vite, Bun, and React Router, plus high-fidelity prototypes (Figma, Penpot, Adobe XD) and UML diagrams.',
    },
    highlights: [
      {
        pt: 'Features financeiras e navegação fluida com React, TypeScript, Vite e Bun.',
        en: 'Financial web features and routing flows using React, TypeScript, Vite, and Bun.',
      },
      {
        pt: 'Atuação com Linux, n8n, NextCloud, Vuetify e integração de APIs REST.',
        en: 'Worked across Linux, n8n, NextCloud, Vuetify, and REST API integration.',
      },
    ],
    technologies: ['React', 'TypeScript', 'Bun', 'Vite', 'Linux', 'REST APIs'],
  },
  {
    id: 'freelance',
    yearLabel: '24/25',
    role: {
      pt: 'Desenvolvedor Frontend e Designer UX',
      en: 'Frontend Developer & UX Designer',
    },
    company: 'Projeto Freelance',
    period: { pt: 'Nov 2024 – Abr 2025', en: 'Nov 2024 – Apr 2025' },
    location: 'São Paulo/SP',
    summary: {
      pt: 'Planejamento e desenvolvimento de landing page para pequeno negócio focada em conversão e UX, utilizando Penpot para design, HTML/CSS/JavaScript na implementação e integração direta com WhatsApp.',
      en: 'Planned and built a conversion-focused landing page for a small business using Penpot for UX design, HTML/CSS/JavaScript for implementation, and direct WhatsApp customer integration.',
    },
    highlights: [
      {
        pt: 'Design no Penpot e implementação responsiva em HTML, CSS e JavaScript.',
        en: 'UX design in Penpot and responsive implementation in HTML, CSS, and JavaScript.',
      },
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Penpot', 'UX/UI'],
  },
  {
    id: 'peregum',
    yearLabel: '2024',
    role: {
      pt: 'Analista em Desenvolvimento de Sistemas Jr',
      en: 'Jr. Systems Development Analyst',
    },
    company: 'Instituto Peregum',
    period: { pt: 'Mar 2024 – Ago 2024', en: 'Mar 2024 – Aug 2024' },
    location: 'São Paulo/SP',
    summary: {
      pt: 'Levantamento e análise de requisitos para a plataforma EaD Peregum (PHP, HTML e CSS), acompanhamento via Kanban/Trello, validação de regras de negócio com cliente e prototipagem em Figma, Penpot e Canva.',
      en: 'Requirements gathering and analysis for the Peregum e-learning platform (PHP, HTML, CSS), Kanban/Trello tracking, business-rule validation with stakeholders, and UI prototyping in Figma, Penpot, and Canva.',
    },
    highlights: [
      {
        pt: 'Tradução de regras de negócio para o time de desenvolvimento terceirizado.',
        en: 'Translated business rules for the external engineering team.',
      },
    ],
    technologies: ['Requisitos', 'Kanban', 'Figma', 'Penpot', 'PHP'],
  },
  {
    id: 'educafro',
    yearLabel: '2023',
    role: { pt: 'Estagiário de Tecnologia', en: 'Technology Intern' },
    company: 'EDUCAFRO',
    period: { pt: 'Mai 2023 – Jul 2023', en: 'May 2023 – Jul 2023' },
    location: 'São Paulo/SP',
    summary: {
      pt: 'Manutenção de desktops dos laboratórios, troca de peças, instalação de Windows e Pacote Office, suporte à equipe com ferramentas digitais e consultoria em processos computadorizados.',
      en: 'Lab desktop maintenance, hardware upgrades, Windows and Office installation, team digital-tool support, and consulting on computerized workflows.',
    },
    highlights: [
      {
        pt: 'Consultoria de melhoria de processos computadorizados para a equipe.',
        en: 'Consulted on improving computerized workflows across the team.',
      },
    ],
    technologies: ['Hardware', 'Windows', 'Suporte TI', 'Processos'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'fatec',
    institution: 'Fatec Zona Sul — São Paulo/SP',
    degree: {
      pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas (Média: 9,2/10,0)',
      en: 'Associate Degree in Systems Analysis & Development (GPA: 9.2/10.0)',
    },
    period: 'Fev 2023 – Dez 2025',
    details: {
      pt: 'Certificações complementares: AWS Foundations (Computação em Nuvem) e Access E2C Língua Inglesa (210h).',
      en: 'Additional certifications: AWS Foundations (Cloud Computing) and Access E2C English Program (210h).',
    },
  },
  {
    id: 'etec-fs',
    institution: 'Etec de Embu — São Paulo/SP',
    degree: {
      pt: 'Técnico em Desenvolvimento de Sistemas (ênfase em Engenharia de Computação)',
      en: 'Technical Diploma in Systems Development (Computer Engineering focus)',
    },
    period: 'Fev 2026 – Jul 2027',
    details: {
      pt: 'Formações técnicas anteriores pela ETEC em Informática, Redes de Sistemas/Telecomunicações e Administração.',
      en: 'Previous ETEC technical diplomas in Informatics, Systems Networks & Telecom, and Business Administration.',
    },
  },
];

export const VOLUNTEERING: VolunteeringItem[] = [
  {
    id: 'carolina-de-jesus',
    role: {
      pt: 'Professor de Inglês (Voluntário)',
      en: 'Volunteer English Teacher',
    },
    organization: 'Cursinho Popular Carolina de Jesus',
    period: { pt: 'Dez 2023 – Atual', en: 'Dec 2023 – Present' },
    description: {
      pt: 'Ministro aulas de Inglês para turmas de até 120 alunos, com material didático adaptado a diferentes níveis de proficiência.',
      en: 'Teaching English classes to groups of up to 120 students, creating tailored learning materials for different proficiency levels.',
    },
    impactBadge: {
      pt: 'Até 120 alunos',
      en: 'Up to 120 students',
    },
  },
  {
    id: 'db-study-group',
    role: {
      pt: 'Líder de Grupo de Estudos em Banco de Dados',
      en: 'Database Study Group Leader',
    },
    organization: 'Fatec Zona Sul',
    period: { pt: 'Dez 2024 – Jan 2025', en: 'Dec 2024 – Jan 2025' },
    description: {
      pt: 'Conduzi sessões de estudo em PostgreSQL e modelagem de dados para 12 colegas com exercícios práticos direcionados.',
      en: 'Led PostgreSQL and data-modeling study sessions for 12 peers with focused hands-on exercises.',
    },
    impactBadge: {
      pt: '+40% aprovação',
      en: '+40% pass rate',
    },
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: '/in/wesley-g-oliveira',
    icon: 'in',
    href: 'https://www.linkedin.com/in/wesley-g-oliveira/',
    external: true,
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@akinOnnim',
    icon: 'GH',
    href: 'https://github.com/akinOnnim',
    external: true,
  },
  {
    id: 'email',
    name: 'E-mail',
    handle: CONTACT_EMAIL,
    icon: '@',
    href: `mailto:${CONTACT_EMAIL}`,
    external: false,
    copyValue: CONTACT_EMAIL,
  },
];

export const TOP_RESOURCES: ResourceLinkItem[] = [
  {
    id: 'java-roadmap',
    label: {
      pt: 'Meu Roadmap Java Backend no GitHub',
      en: 'My Java Backend Roadmap on GitHub',
    },
    href: 'https://github.com/akinonnim/RoadMap-Pessoal---JAVA-BACKEND',
  },
  {
    id: 'angular-docs',
    label: {
      pt: 'Documentação Oficial do Angular',
      en: 'Official Angular Documentation',
    },
    href: 'https://angular.dev/',
  },
  {
    id: 'spring-guides',
    label: {
      pt: 'Guias Práticos do Spring Boot',
      en: 'Spring Boot Practical Guides',
    },
    href: 'https://spring.io/guides',
  },
];
