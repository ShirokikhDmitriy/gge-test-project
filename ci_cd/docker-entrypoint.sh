#!/bin/sh
set -eu

cd /app

MARKER_FILE="node_modules/.deps-hash"

current_hash() {
    cat package.json package-lock.json | sha256sum | cut -d' ' -f1
}

HASH="$(current_hash)"

if [ -d node_modules ] && [ -f "$MARKER_FILE" ] && [ "$(cat "$MARKER_FILE")" = "$HASH" ]; then
    echo "[entrypoint] Зависимости актуальны."
else
    echo "[entrypoint] package.json/package-lock.json изменились — устанавливаю зависимости..."
    npm ci --no-audit --no-fund
    printf '%s\n' "$HASH" > "$MARKER_FILE"
fi

exec "$@"
