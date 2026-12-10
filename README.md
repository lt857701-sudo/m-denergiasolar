# M&D Energia Solar - Site Institucional

Site institucional responsivo, otimizado para performance, acessibilidade e SEO.

## Estrutura do Projeto

```
/
├── index.html              # Página principal (único HTML do site)
├── assets/
│   ├── hero2.png            # Imagem master da hero (1672x941)
│   ├── hero-800.webp        # Hero desktop/tablet (800, 1200, 1672)
│   ├── hero-*.jpg           # Fallback JPEG dos mesmos tamanhos
│   ├── hero-mobile-*.webp   # Recorte quadrado para mobile (480, 800, 941)
│   ├── hero-mobile-*.jpg    # Fallback JPEG do recorte mobile
│   ├── logo-160.webp        # Logo otimizado do header (srcset com 320)
│   └── LEIA-ME.txt          # Especificação das imagens da hero e do logo
├── .htaccess                # Configuração Apache (Hostinger/HostGator)
├── vercel.json             # Configuração Vercel
├── .gitignore
└── README.md
```

## Deploy

### Vercel
1. Conecte o repositório no Vercel.
2. O `vercel.json` já está configurado para servir arquivos estáticos.
3. Deploy automático a cada push na branch `main`.

### Hostinger (hospedagem compartilhada Apache)
1. Faça upload de **todos os arquivos** para `public_html/`.
2. O arquivo `.htaccess` já está incluso para:
   - Redirecionar HTTP → HTTPS
   - Remover extensão `.html` das URLs
   - Cache de assets (imagens, CSS, JS)
   - Compressão Gzip/Deflate
   - Segurança (headers CSP, X-Frame-Options, etc.)

### HostGator (cPanel Apache)
Mesmo procedimento da Hostinger: suba os arquivos para `public_html/` e o `.htaccess` já configurado funcionará.

## Imagens
- A hero usa a pasta `assets/` (veja `assets/LEIA-ME.txt` para tamanhos e nomes exatos).
- Formatos: `.webp` para todos os navegadores modernos e `.jpg` como fallback.
- Recomendado: imagem panorâmica no desktop com o assunto à direita (o texto fica sobreposto à esquerda) e um recorte quadrado para o mobile.
- Se alguma imagem faltar, a hero exibe um fundo gráfico (gradiente solar) — nada de imagem quebrada.
- O logo do header/rodapé vem de `assets/logo-160.webp` (com `srcset` 2x).
- Demais imagens (cards, seções) estão hospedadas no Google Cloud (URLs absolutas) e já possuem `loading="lazy"`.

## Scripts úteis

```bash
# Verificar se arquivos essenciais existem
ls -la index.html .htaccess vercel.json assets/
```

## Checklist pré-deploy
- [ ] `index.html` está na raiz
- [ ] Imagens da hero dentro de `assets/`
- [ ] `assets/logo-160.webp` presente
- [ ] `.htaccess` presente
- [ ] `vercel.json` presente
- [ ] `.gitignore` configurado
- [ ] Testar localmente: `npx serve .` ou abrir `index.html` no navegador

## Tecnologias
- HTML5 semântico + CSS (Tailwind via CDN)
- JavaScript vanilla (ES6+)
- Tailwind CSS via CDN
- Google Fonts: Manrope, Outfit, Syne
- Animações CSS + IntersectionObserver
- Dark mode com persistência (localStorage + prefers-color-scheme)

## Acessibilidade
- Contraste WCAG AA
- `prefers-reduced-motion` respeitado
- ARIA labels nos botões e formulários
- Navegação por teclado funcional
- `alt` em todas as imagens

## Performance
- `srcset`/`sizes` na hero
- `loading="lazy"` nas imagens below-the-fold
- `priority` na hero image
- CSS/JS inline crítico
- Cache via `.htaccess` (1 ano para assets estáticos)

## Licença
Proprietário – M&D Energia Solar.