# Better Auth Next.js Demo

Demo simples em Next.js App Router usando Better Auth + GitHub + SQLite.

## O que está incluído

- Login social com GitHub via Better Auth
- Persistência local em SQLite (`better-auth.sqlite`)
- API route `app/api/auth/[...all]/route.ts`
- Página principal que mostra o estado de autenticação
- UI leve com Tailwind CSS e ícone SVG do GitHub

## Como usar

1. Instale dependências:

```bash
npm install
```

2. Crie o arquivo de ambiente:

```bash
copy .env.example .env.local
```

3. Preencha as variáveis em `.env.local`:

```env
GITHUB_CLIENT_ID=seu_id_do_github
GITHUB_CLIENT_SECRET=seu_segredo_do_github
```

4. Configure a aplicação GitHub OAuth com callback:

```
http://localhost:3000/api/auth/github/callback
```

5. Gere o esquema do banco:

```bash
npm run migrate
```

6. Rode o servidor de desenvolvimento:

```bash
npm run dev
```

7. Acesse:

```bash
http://localhost:3000
```

## Comportamento

- `Entrar com GitHub` inicia OAuth e redireciona de volta à home.
- Se estiver logado, a página mostra `Logado como <nome/email>`.
- O botão `Sair` encerra a sessão.
