# FreeChatium

> A Serverless Edge AI Workspace with Puter.js zero-key client engine, OpenRouter 100+ models, multi-modal vision, live sandboxed code execution, and cloud storage.

FreeChatium is a Next.js application that provides an interactive, accessible, and fast AI workspace. Powered by Puter.js and OpenRouter, it offers access to over 100 AI models (including Claude 3.5, GPT-4o, DeepSeek V3, and Mistral Large), robust sandboxed code execution, and seamless cloud storage capabilities.

## 🚀 Getting Started

### Prerequisites

- **Node.js** 22.x or higher
- **pnpm** 12.x or higher

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/BleckWolf25/FreeChatium.git
   cd FreeChatium
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Run the development server:

   ```bash
   pnpm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📝 Available Scripts

- `pnpm dev` - Start the Next.js development server
- `pnpm build` - Compile the production application and export it as static files
- `pnpm start` - Start the production build locally
- `pnpm lint` - Run ESLint on the codebase
- `pnpm lint:fix` - Run ESLint and automatically fix issues
- `pnpm test` - Run unit and integration tests using Vitest
- `pnpm test:e2e` - Run end-to-end integration tests using Playwright
- `pnpm format` - Run Prettier to format the codebase
- `pnpm format:check` - Check formatting without making modifications
- `pnpm typecheck` - Run TypeScript compiler check
- `pnpm validate` - Run all checks, linting, formatting, and tests

## 🏗️ Project Structure

```zsh
FreeChatium/
├── .next/               # Next.js build output (generated)
├── public/              # Static public assets (icons, PWA manifest, etc.)
├── scripts/             # Utility and automation scripts (e.g., generate-icons)
├── app/                 # App Router layout, pages, and metadata
├── components/          # React UI components (shadcn/ui style, providers, etc.)
├── lib/                 # Shared library functions & utilities
├── package.json
├── tsconfig.json        # TypeScript configuration
├── tailwind.config.ts   # Tailwind CSS configuration
└── eslint.config.ts     # ESLint configuration
```

## 🧪 Testing

The project uses Vitest for unit/integration tests and Playwright for browser e2e testing.

### Run Unit Tests

```bash
pnpm test
```

### Run End-to-End Tests

```bash
pnpm test:e2e
```

## ❄️ NixOS Support

NixOS users get a fully reproducible development environment through Nix flakes — no Docker or containers required.

### Using the dev shell

With flakes enabled, either enter the shell manually:

```bash
nix develop
```

or let direnv do it automatically on `cd` (one-time setup):

```bash
echo "use flake" >> .envrc  # already committed; just allow it
direnv allow
```

The shell pins Node.js 22 (same as CI) and pnpm, so `pnpm install && pnpm dev` behaves identically to any other platform. Native dependencies (sharp, esbuild) build through pnpm's own `allowBuilds` policy in `pnpm-workspace.yaml`.

### Notes

- `nix flake check` validates the flake; `nix fmt` formats all `.nix` files with nixfmt.
- Playwright e2e browsers are not managed by the flake — run `pnpm test:e2e:install` once per checkout. If Playwright's downloaded Chromium fails to launch on NixOS due to missing system libraries, run e2e in CI or with a system-installed browser.
- Update dependencies of the flake itself deliberately with `nix flake update`, then commit the new `flake.lock`.

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) before submitting a pull request.

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔒 Security

For security concerns, please review our [Security Policy](SECURITY.md).

## 📧 Contact

For questions or support, please open an issue on GitHub or contact [joao.coutinho08@gmail.com](mailto:joao.coutinho08@gmail.com).

---

Built with ❤️ using Next.js, React, Tailwind CSS, shadcn/ui, TypeScript, Puter.js, and OpenRouter
