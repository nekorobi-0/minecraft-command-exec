#!/bin/bash
set -eux
cd "$(dirname "$0")"
# build react
cd frontend
npx install-changed
npm run build
