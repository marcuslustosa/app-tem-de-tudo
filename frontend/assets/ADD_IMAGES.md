# 📸 Como Adicionar Imagens ao Sistema

## 1. Logo Principal do "Tem de Tudo"
**Arquivo:** `frontend/assets/logos/tem-de-tudo-logo.png`

**Recomendações:**
- Formato: PNG com fundo transparente
- Dimensões: 200x60 pixels (logo horizontal)
- Cores: Azul (#667eea) e roxo (#764ba2) - cores do tema

## 2. Fotos de Perfil de Usuários
**Pasta:** `frontend/assets/profiles/`

**Exemplos necessários:**
- `usuario-exemplo-1.jpg`
- `usuario-exemplo-2.jpg` 
- `usuario-exemplo-3.jpg`

**Recomendações:**
- Formato: JPG ou PNG
- Dimensões: 200x200 pixels (quadrado)
- Estilo: Retratos profissionais/casuais

## 3. Logos de Empresas
**Pasta:** `frontend/assets/logos/empresas/`

**Exemplos necessários:**
- `restaurante-joao-logo.png`
- `boutique-fashion-logo.png`
- `academia-fit-logo.png`
- `supermercado-bompreco-logo.png`

**Recomendações:**
- Formato: PNG com fundo transparente
- Dimensões: 150x150 pixels (quadrado)
- Estilo: Logotipos profissionais

## 4. Fotos de Empresas
**Pasta:** `frontend/assets/companies/`

**Para cada empresa, adicione:**
- Foto da fachada (`restaurante-joao-fachada.jpg`)
- Foto interna (`restaurante-joao-interna-1.jpg`)
- Foto dos produtos (`restaurante-joao-pratos-1.jpg`)

**Recomendações:**
- Formato: JPG
- Dimensões: 800x600 pixels (paisagem)
- Qualidade: Alta resolução

## 5. Imagens de Produtos/Serviços
**Pasta:** `frontend/assets/products/`

**Exemplos:**
- `prato-feito.jpg`
- `hamburguer-artesanal.jpg`
- `sobremesa-chocolate.jpg`
- `roupa-moda-verao.jpg`

## 6. Ícones do Sistema
**Pasta:** `frontend/assets/icons/`

**Ícones necessários:**
- Ícones FontAwesome já estão incluídos via CDN
- Ícones personalizados (se necessário)

## 📋 Passos para Adicionar:

1. **Baixe ou crie** as imagens seguindo as recomendações
2. **Salve** nas pastas correspondentes
3. **Atualize** os dados das empresas/usuários com os caminhos das imagens
4. **Teste** se as imagens carregam corretamente

## 🎨 Ferramentas Recomendadas:

- **Canva**: Para criar logos e editar imagens
- **GIMP**: Editor de imagens gratuito
- **TinyPNG**: Para comprimir imagens sem perder qualidade
- **Remove.bg**: Para remover fundos de imagens

## 🔗 URLs de Exemplo:

As imagens serão servidas em:
- `http://localhost:3000/uploads/logos/tem-de-tudo-logo.png`
- `http://localhost:3000/uploads/profiles/usuario-exemplo-1.jpg`
- `http://localhost:3000/uploads/companies/restaurante-joao-fachada.jpg`

## ⚠️ Importante:

- Mantenha backups das imagens originais
- Use nomes descritivos e consistentes
- Otimize as imagens para web (compressão)
- Respeite direitos autorais das imagens

## 🚀 Para Produção:

Na Hostinger, faça upload das pastas:
- `uploads/` (gerado automaticamente)
- `frontend/assets/` (imagens estáticas)
