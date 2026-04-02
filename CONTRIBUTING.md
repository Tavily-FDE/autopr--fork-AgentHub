# Contributing to AgentHub

Thank you for your interest in contributing to AgentHub! This guide will help you get started.

## Development Setup

### Prerequisites

- Node.js >= 20.0.0
- pnpm >= 9.15
- Docker (for local database and Redis)

### Getting Started

1. **Fork and clone** the repository:

```bash
git clone https://github.com/your-username/agenthub.git
cd agenthub
```

2. **Install dependencies**:

```bash
pnpm install
```

3. **Set up environment variables**:

```bash
cp .env.example .env
# Edit .env with your local configuration
```

4. **Start infrastructure** (database + Redis):

```bash
docker compose up -d
```

5. **Run migrations and seed data**:

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```

6. **Start the development server**:

```bash
pnpm dev
```

## Project Structure

This is a Turborepo monorepo with three apps and four shared packages:

- `apps/web` — Next.js dashboard and API
- `apps/worker` — BullMQ task execution worker
- `apps/mcp-server` — MCP protocol server
- `packages/db` — Database schema and migrations
- `packages/config` — Shared configuration
- `packages/validators` — Zod validation schemas
- `packages/types` — Shared TypeScript types

## Code Style

- **TypeScript** for all source code
- **Prettier** for formatting — run `pnpm format` before committing
- **ESLint** for linting — run `pnpm lint`

## Making Changes

1. Create a new branch from `main`:

```bash
git checkout -b feature/your-feature-name
```

2. Make your changes and ensure they pass checks:

```bash
pnpm lint
pnpm build
```

3. Commit with a clear, descriptive message:

```bash
git commit -m "add: description of your change"
```

4. Push your branch and open a pull request against `main`.

## Pull Request Guidelines

- Keep PRs focused — one feature or fix per PR
- Include a clear description of what changed and why
- Update documentation if your changes affect the API or configuration
- Ensure the build passes before requesting review

## Reporting Issues

Found a bug or have a feature request? Please [open an issue](../../issues) with:

- A clear title and description
- Steps to reproduce (for bugs)
- Expected vs actual behavior
- Your environment (OS, Node.js version, etc.)

## License

By contributing to AgentHub, you agree that your contributions will be licensed under the [MIT License](LICENSE).
