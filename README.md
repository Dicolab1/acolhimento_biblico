# Acolhimento Bíblico

Projeto inicial de um assistente de acolhimento espiritual. A pessoa descreve o que está vivendo, o sistema identifica um tema e apresenta uma mensagem acolhedora acompanhada de referências bíblicas. Quando configurada, a aplicação consulta o texto das passagens na API.Bible.

> Este projeto não realiza diagnóstico e não substitui atendimento médico, psicológico, pastoral ou emergencial.

## Tecnologias

- Node.js 20+
- Express 5
- EJS
- API.Bible
- JavaScript e CSS sem framework

## Como executar

```bash
npm install
```

Copie o arquivo de ambiente:

**Windows (Prompt):**

```bat
copy .env.example .env
```

**PowerShell:**

```powershell
Copy-Item .env.example .env
```

Inicie:

```bash
npm run dev
```

Abra `http://localhost:3000`.

Sem chave, o projeto funciona em modo demonstrativo, mostrando a mensagem e as referências bíblicas.

## Configurar a API.Bible

1. Crie uma conta no portal da API.Bible.
2. Cadastre uma aplicação e aguarde a aprovação, quando aplicável.
3. Copie a chave da aplicação.
4. No `.env`, preencha:

```env
API_BIBLE_KEY=sua_chave
```

5. Reinicie o servidor.
6. Abra no navegador:

```text
http://localhost:3000/api/bibles
```

7. Localize uma tradução em português disponível para sua chave e copie o campo `id`.
8. Preencha o `.env`:

```env
API_BIBLE_ID=id_da_biblia
```

9. Reinicie o servidor novamente.

Nunca coloque a chave no JavaScript do navegador ou envie o arquivo `.env` para o GitHub.

## Rotas

- `GET /` — interface principal
- `GET /health` — saúde da aplicação
- `POST /api/comfort` — recebe `{ "message": "..." }`
- `GET /api/bibles` — lista traduções em português acessíveis pela chave

## Estrutura

```text
acolhimento-biblico/
├── public/
│   ├── css/style.css
│   └── js/app.js
├── src/
│   ├── config/env.js
│   ├── controllers/
│   ├── data/themes.js
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   └── server.js
├── views/index.ejs
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Próximas etapas sugeridas

1. Persistir temas e passagens no PostgreSQL.
2. Criar painel administrativo para revisão das associações entre temas e versículos.
3. Adicionar autenticação e histórico somente com consentimento explícito.
4. Integrar IA/RAG sem permitir que o modelo invente textos bíblicos.
5. Aprimorar o protocolo de risco com revisão de profissionais de saúde mental.
6. Registrar métricas sem armazenar relatos pessoais desnecessários.
