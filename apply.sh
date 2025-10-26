#!/usr/bin/env bash
set -euo pipefail

# This script copies the provided files into a zotero-plugin-template project.
# Usage: from INSIDE your template project folder:
#   bash /PATH/TO/apply.sh

BUNDLE_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$(pwd)"

echo "Applying Copy Item Key files into: $PROJECT_DIR"

mkdir -p "$PROJECT_DIR/src/modules"

# Copy background.ts
cp "$BUNDLE_DIR/src/background.ts" "$PROJECT_DIR/src/background.ts"
echo " - Updated src/background.ts"

# Copy module
cp "$BUNDLE_DIR/src/modules/copyItemKey.ts" "$PROJECT_DIR/src/modules/copyItemKey.ts"
echo " - Added src/modules/copyItemKey.ts"

echo "Done. Now run: npm install && npm run build"
