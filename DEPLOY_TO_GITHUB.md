# 🚀 Deploy para GitHub - Plataforma UNICEPLAC

## Código já está pronto e commitado localmente!

### Opção 1: Push via Personal Access Token (Recomendado)

1. **Gere um Personal Access Token no GitHub:**
   - Acesse: https://github.com/settings/tokens
   - Clique em "Generate new token (classic)"
   - Marque a permissão: `repo` (Full control of private repositories)
   - Gere o token e copie (você só verá uma vez!)

2. **Faça o push com o token:**
   ```bash
   cd /app
   git push https://SEU_TOKEN@github.com/LordErl/ItsEducaCorporation.git main
   ```

### Opção 2: Push via SSH

1. **Configure SSH key (se ainda não tiver):**
   ```bash
   ssh-keygen -t ed25519 -C "seu_email@example.com"
   cat ~/.ssh/id_ed25519.pub
   ```
   - Adicione a chave pública no GitHub: https://github.com/settings/keys

2. **Altere o remote e faça push:**
   ```bash
   cd /app
   git remote set-url origin git@github.com:LordErl/ItsEducaCorporation.git
   git push -u origin main
   ```

### Opção 3: Download e Push Manual

1. **Baixe o código (se estiver em ambiente Emergent):**
   - O código está em `/app`
   - Você pode copiar os arquivos para sua máquina local

2. **Na sua máquina local:**
   ```bash
   git clone https://github.com/LordErl/ItsEducaCorporation.git
   # Copie os arquivos do projeto para o repositório clonado
   git add .
   git commit -m "feat: Plataforma de Gestão Estratégica UNICEPLAC completa"
   git push origin main
   ```

## 📦 O que está incluído neste commit:

### Backend (/app/backend/)
- ✅ Sistema de autenticação JWT
- ✅ APIs REST para todos os módulos
- ✅ Integração MongoDB
- ✅ Preparado para integração SOAP

### Frontend (/app/frontend/)
- ✅ React + Tailwind CSS
- ✅ 4 Módulos completos (Educacional, Financeiro, RH, Estratégico)
- ✅ Sistema de Temas (Light/Dark)
- ✅ 6 Drill-downs detalhados
- ✅ Visualizações 2D e 3D com Recharts
- ✅ Componentes Shadcn UI

### Funcionalidades Principais:
- 🌓 Modo claro/escuro completo
- 🔍 Sistema de drill-down em todos os dashboards
- 📊 Dashboards interativos com visualizações 3D
- 🎨 Design moderno com glassmorphism
- 📱 Responsivo para mobile, tablet e desktop
- 🔐 Autenticação segura com JWT

---

## ⚡ Comando Rápido (com seu token)

```bash
cd /app
git push https://SEU_GITHUB_TOKEN@github.com/LordErl/ItsEducaCorporation.git main
```

Substitua `SEU_GITHUB_TOKEN` pelo token que você gerou no GitHub.
