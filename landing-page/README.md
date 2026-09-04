# 21 Dias Sem Cigarro - Landing Page de Alta Conversão

Esta é uma landing page desenvolvida com HTML5, CSS3 e JavaScript Vanilla puros, otimizada para alta conversão.

## Estrutura de Arquivos
- `index.html`: Estrutura principal da página com todas as seções otimizadas para conversão.
- `style.css`: Estilização completa, mobile-first, com variáveis CSS para fácil manutenção das cores da paleta.
- `main.js`: Lógica de animações com GSAP e ScrollTrigger, timer evergreen e interatividade.

## Tecnologias Utilizadas
- HTML5 Semântico
- CSS3 (Grid, Flexbox)
- JavaScript Vanilla
- GSAP & ScrollTrigger (via CDN) para animações baseadas no scroll
- Google Fonts (Plus Jakarta Sans)

## Integração com Checkout (Cakto)
Para conectar os botões de CTA ao seu checkout no Cakto:
1. Abra o arquivo `index.html`.
2. Busque por `href="#precos"` e substitua pelos links do seu checkout Cakto, ou vá diretamente na Seção de Preços (linha ~190) e altere os links dos botões `href="#"` para o link direto do produto correspondente no Cakto.

## Publicação
Como não há dependências de build (sem Node.js, Webpack, etc.), você pode hospedar esses arquivos estáticos em qualquer servidor web simples, como:
- GitHub Pages
- Vercel
- Netlify
- Hostinger / Locaweb (via FTP)

Basta fazer o upload da pasta `landing-page` (contendo index.html, style.css e main.js) para o seu servidor.
