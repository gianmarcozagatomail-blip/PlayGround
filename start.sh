#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"
PORT="${PORT:-3000}"
OPENCODE_WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
RUNTIME_DIR="${RUNTIME_DIR:-/home/runner/work/_temp/omgithub-runtime}"
export PORT OPENCODE_WEB_DIR RUNTIME_DIR PROJECT_DIR

/usr/bin/time -p mkdir -p "$OPENCODE_WEB_DIR"
/usr/bin/time -p npm ci --no-audit --no-fund
/usr/bin/time -p npm run build -- --base=./
/usr/bin/time -p node -e 'const fs=require("node:fs");const path=require("node:path");const metadata={project:process.env.PROJECT_DIR,directory:path.resolve(process.env.PROJECT_DIR,"dist")};fs.writeFileSync(path.join(process.env.OPENCODE_WEB_DIR,"deployment-output.json"),JSON.stringify(metadata));'
/usr/bin/time -p test -f "$PROJECT_DIR/dist/index.html"
/usr/bin/time -p "$PROJECT_DIR/node_modules/.bin/vite" preview --host 0.0.0.0 --port "$PORT" --strictPort
