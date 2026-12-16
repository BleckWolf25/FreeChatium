# @file flake.nix
#
# @version 1.0.0
# @author BleckWolf25
# @license MIT
#
# @summary Reproducible development environment for FreeChatium.
#
# @description
# Provides a pinned Node.js and pnpm dev shell so `nix develop` (or direnv)
# yields the same toolchain as CI, which runs on Node 22 with pnpm. Native
# dependencies (sharp, esbuild) build through pnpm's own allowBuilds policy in
# pnpm-workspace.yaml. No containers or Docker are involved.
#
# @since 16/12/2026
# @updated 16/12/2026

# ---------- ARGUMENTS
{
  description = "FreeChatium — Serverless Edge AI Workspace (Next.js + pnpm)";

  # ---------- LET BINDINGS
  inputs = {
    # Pinned branch, not master; bump with `nix flake update` deliberately.
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs =
    { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (
      system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
      in
      {
        # ---------- DEV SHELLS
        devShells.default = pkgs.mkShell {
          # Node 22 matches .github/workflows/ci.yml and the >=22 engines field.
          packages = with pkgs; [
            nodejs_22
            pnpm
            git
          ];

          # Playwright (e2e) downloads its own browser builds; run
          # `pnpm test:e2e:install` once per checkout. The NixOS system
          # libraries chromium needs are not bundled by Playwright — if
          # browsers fail to launch, prefer nixpkgs chromium via
          # `chromium.override { commandLineArgs = [ "--no-sandbox" ]; }`
          # or run e2e inside the CI workflow.
          shellHook = ''
            echo "FreeChatium dev shell — $(node --version) / pnpm $(pnpm --version)"
            test -d node_modules || echo "Run 'pnpm install' to set up dependencies."
          '';
        };

        # ---------- FORMATTER
        formatter.${system} = pkgs.nixfmt-tree;
      }
    );
}
