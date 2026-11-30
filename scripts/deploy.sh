#!/usr/bin/env bash
set -e
cd /var/www/novation-app
git fetch origin main
git reset --hard origin/main
npm ci
npm run build
pm2 restart ads
curl -sI http://127.0.0.1:3020 | head -1
