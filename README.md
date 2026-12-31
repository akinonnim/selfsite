# 🧑‍💻 Akin Dev — Portfólio Pessoal (Monorepo)

![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)
![PrimeNG](https://img.shields.io/badge/PrimeNG-21-007ACC?logo=primeng&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

> Portfólio interativo desenvolvido em **Angular 21 + PrimeNG 21** (tema terroso customizado com `@primeuix/themes` + `PrimeIcons`), estruturado em monorepo pronto para futura integração de backend **Java / Spring Boot**.

## 📁 Estrutura do Monorepo

```text
.
├── frontend/               # Aplicação Angular (portfólio estático interativo)
│   ├── public/             # Assets estáticos (currículo PDF, logotipo)
│   └── src/app/
│       ├── core/           # Modelos, dados tipados e serviços (tema e idioma)
│       └── components/     # Navbar, Hero, Experiência, Tecnologias, Projetos, Contato e Footer
├── backend/                # Reservado para futura API REST em Java / Spring Boot
└── .github/workflows/      # Deploy automático do frontend no GitHub Pages
```

## 🚀 Funcionalidades Interativas (100% Estático)

- ✅ **Tema Claro / Escuro** com persistência em `localStorage` e detecção automática do sistema
- ✅ **Idioma PT / EN** instantâneo via Angular Signals
- ✅ **Navbar fixa (sticky)** com destaque automático da seção visível (*scroll-spy*) e menu mobile acessível (`Escape` e `aria-expanded`)
- ✅ **Experiências profissionais** com expansão interativa de destaques
- ✅ **Grade de tecnologias** filtrável por categoria (Frontend, Backend, Infraestrutura & Design)
- ✅ **Projetos relevantes** com filtro dinâmico por stack e **modal de detalhes**
- ✅ **Contatos** com botão para copiar e-mail para a área de transferência
- ✅ **Download direto do currículo** em PDF e botão flutuante "Voltar ao topo"

## 🛠️ Como rodar localmente

```bash
cd frontend
npm install
npm start
```

Acesse `http://localhost:4200`.

### Build de produção

```bash
cd frontend
npm run build -- --base-href ./
```

## 👤 Autor

**Wesley Oliveira** — Analista de Sistemas e Engenheiro de Software em Formação.

- LinkedIn: [Wesley G. Oliveira](https://www.linkedin.com/in/wesley-g-oliveira/)
- GitHub: [@akinonnim](https://github.com/akinonnim)
- E-mail: [wesleyoliveira@tutamail.com](mailto:wesleyoliveira@tutamail.com)
