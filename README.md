# Tecsync Engine

> Plataforma full-stack de automação de fluxos, captura de contatos via webhook e análise de repositórios públicos do GitHub.

Projeto desenvolvido por [João Henrique](https://github.com/Jhenrique00) como produto em evolução e peça de portfólio full-stack (**React, TypeScript, Node.js, Express e PostgreSQL**).

---

## Prévia

> *Dica de portfólio:* adicione aqui 2 ou 3 capturas de tela em `docs/screenshots/` (ex.: `landing.png`, `builder.png`, `crm.png`) ou um GIF curto mostrando o editor de fluxos funcionando.

```markdown
<!-- Exemplo depois de tirar os prints:
![Landing Page](docs/screenshots/landing.png)
![Editor de Fluxos](docs/screenshots/builder.png)
-->
```

---

## O que já funciona nesta versão

- **Landing page e painel administrativo:** interface responsiva em React + TypeScript com catálogo, prévia do dashboard, FAQ e área autenticada.
- **Autenticação e workspaces:** cadastro, login por sessão, controle de acesso por papel (`owner`, `admin`, `member`) e isolamento de dados por workspace.
- **Motor de fluxos próprio (`server/src/engine/`):**
  - Gatilhos: `trigger.manual`, `trigger.schedule` (1h, 6h, 12h, 24h) e `trigger.webhook` (POST autenticado).
  - Ações e lógica: `crm.contact`, `github.report`, `http.request` (HTTPS), `email.send` (SMTP com TLS) e `logic.condition` (`SE/SENÃO`).
  - Resolução segura de variáveis `{{ trigger.campo }}` e `{{ steps.<bloco>.output.campo }}` sem `eval`.
- **CRM integrado:** captura e atualização de contatos por e-mail preservando a etapa comercial.
- **GitHub Analytics:** relatórios de commits, issues e pull requests de repositórios públicos com histórico salvo no PostgreSQL e agendamento local.
- **Segurança aplicada:**
  - Validação de entrada com `zod`, cabeçalhos de segurança com `helmet` e `express-rate-limit`.
  - Credenciais criptografadas em repouso com `AES-256-GCM` vinculadas ao `workspaceId` (AAD).
  - Ocultação automática de tokens e segredos em logs/histórico (`redact`).
- **Testes automatizados:** suítes unitárias e de integração cobrindo motor de fluxos, conexões, CRM, webhooks e editor no frontend.

---

## Roadmap (próximas ideias)

Itens mapeados para evolução futura, sem bloquear o uso local atual:
- Integração com WhatsApp e lembretes automáticos de agenda.
- Extração e organização de documentos (PDFs e planilhas).
- Deploy em produção com modo demonstração público (sem exigir configuração local).

---

## Arquitetura

```text
tecsync-engine/
├── frontend/          # React 19 + TypeScript + Vite (landing, painel, editor visual, CRM)
├── server/            # Node.js + Express 5 + TypeScript + PostgreSQL
│   └── src/engine/    # Registro de blocos, executor, variáveis, conexões e criptografia
├── scripts/           # Automação de dev, build, start e testes
├── examples/          # Exemplo de fluxo (captura-cliente.json)
└── docs/              # Guia de uso local
```

---

## Executar localmente

Requer **Node.js >= 22.13**.

```bash
git clone https://github.com/Jhenrique00/tecsync-engine.git
cd tecsync-engine
npm run setup
npm run build
npm start
```

- Acesso local: `http://127.0.0.1:8000`
- Testes unitários: `npm run test:unit`
- Testes completos (usa PostgreSQL local): `npm test`

Consulte o [guia local](docs/USAGE.md) e os [cuidados de atualização](ATUALIZAR-SEM-PERDER-DADOS.txt). Não publique bancos locais, contas, credenciais ou arquivos `.env`.

---

## Aviso

Projeto em desenvolvimento para execução local. Os testes presentes no repositório não representam certificação de segurança ou disponibilidade em produção.
