#!/bin/bash

echo "🚀 Script de Push para GitHub - Plataforma UNICEPLAC"
echo ""
echo "Este script irá fazer push do código para:"
echo "https://github.com/LordErl/ItsEducaCorporation.git"
echo ""

read -p "Digite seu GitHub Personal Access Token: " TOKEN

if [ -z "$TOKEN" ]; then
    echo "❌ Token não fornecido. Abortando."
    exit 1
fi

echo ""
echo "📦 Fazendo push para o GitHub..."

git push https://$TOKEN@github.com/LordErl/ItsEducaCorporation.git main

if [ $? -eq 0 ]; then
    echo "✅ Push realizado com sucesso!"
    echo "🌐 Acesse: https://github.com/LordErl/ItsEducaCorporation"
else
    echo "❌ Erro ao fazer push. Verifique seu token e permissões."
fi
