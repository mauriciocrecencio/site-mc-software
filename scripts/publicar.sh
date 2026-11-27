#!/usr/bin/env bash
# Gera o site estático e publica a pasta out/ no branch gh-pages, que o
# GitHub Pages serve em site.mauriciotech.com.br. Cada publicação vira um
# commit novo em cima do gh-pages, então não precisa de push forçado.
#
# O repositório git criado aqui é descartável e só contém a saída do build;
# por isso ele adiciona a pasta out/ inteira.
set -euo pipefail
cd "$(dirname "$0")/.."

npm run build

remoto="$(git remote get-url origin)"
versao="$(git rev-parse --short HEAD)"

cd out
rm -rf .git
git init -q -b gh-pages
if git fetch -q "$remoto" gh-pages 2>/dev/null; then
  git reset -q --soft FETCH_HEAD
fi
git add --all
git commit -q -m "Publica ${versao}"
git push -q "$remoto" gh-pages
rm -rf .git
echo "Publicado: ${versao}"
