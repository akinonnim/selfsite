# Backend (Planejado — Java / Spring Boot)

Este diretório está reservado para a futura API REST em **Java + Spring Boot** do monorepo.

## Escopo previsto (Fase 2)
- Formulário de contato com validação e envio de e-mail (com proteção anti-spam / rate limit).
- Proxy/cache da API pública do GitHub para exibir repositórios e estatísticas em tempo real.
- Painel administrativo autenticado para gerenciamento dinâmico de experiências e projetos.
- Containerização com `Dockerfile` e `docker-compose.yml` integrando `frontend/` e `backend/`.

Atualmente o portfólio funciona **100% estático** a partir do módulo [`frontend/`](../frontend), permitindo deploy direto e gratuito no GitHub Pages.
