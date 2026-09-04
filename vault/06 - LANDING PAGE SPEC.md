# 💻 06 — LANDING PAGE SPECIFICAÇÃO TÉCNICA

## 🎯 Objetivo
Página de vendas direta (one-page direct response landing page) focada em conversão para tráfego pago (Meta Ads) e orgânico (Instagram).

## 🛠️ Stack Tecnológica
- **HTML5 Semântico:** Estrutura clara, SEO-ready com OpenGraph tags.
- **CSS3 Moderno:** Mobile-first, Grid, Flexbox, custom properties (variáveis CSS), micro-animações.
- **JavaScript Vanilla:** Sem overhead de frameworks (Fast Time-to-Interactive).
- **GSAP 3.12 + ScrollTrigger:** Animações fluidas no scroll e revelação progressiva.
- **Áudio Player Nativo HTML5:** Permite ouvir o bônus antes de comprar.

## 📄 Estrutura de Seções (12 Blocos)
1. **Header Sticky:** Logo "21 DIAS LIVRE" + CTA rápido "Quero Parar Agora" (oculta no scroll down, reaparece no scroll up).
2. **Hero Section:**
   - Headline: *"Você não precisa de mais força de vontade. Você precisa de um plano."*
   - Subheadline: *"21 dias. Um método comprovado. E a liberdade que você merece."*
   - Mockup do E-book com red glow animado.
   - Botão CTA Principal (`#precos`).
   - Contador dinâmico com live pulse verde (ex: *"1.247 pessoas já começaram hoje"*).
3. **Seção de Dor (Pattern Interrupt):** Lista com 'X' vermelho destacando as falhas comuns (tentativas anteriores, adesivos de nicotina, recaídas).
4. **Seção do Método (Linha do Tempo):**
   - *Fase 1 (Dias 1-7):* Desintoxicação Física
   - *Fase 2 (Dias 8-14):* Quebra de Gatilhos
   - *Fase 3 (Dias 15-21):* Identidade Livre
5. **Seção de Benefícios (Cards):** Grid com 6 cards destacados (Plano dia a dia, Técnicas psicológicas, Controle de gatilhos, Substitutos práticos, Protocolo de recaída, Identidade de ex-fumante).
6. **Seção O Que Você Recebe:** E-book + Checklist + Áudio anti-fissura + Rastreador financeiro.
7. **Player de Prévia do Áudio:** Amostra do áudio motivacional de emergência com voz suave de mentor (Nelton).
8. **Barra de Urgência:** Faixa vermelha escura destacando encerramento do lote promocional.
9. **Seção de Preços:**
   - *Básico (R$ 29,90):* Apenas o e-book.
   - *Completo (R$ 39,90) [MAIS COMPLETO]:* E-book + Checklist PDF + Áudio MP3 (link direto Cakto).
10. **Prova Social Estilo WhatsApp:** 3 mensagens reais de clientes (João, Maria e Carlos) com horários e checks azuis.
11. **Garantia Incondicional de 7 Dias:** Ícone de escudo, política 100% de devolução sem burocracia.
12. **FAQ Accordion & Final CTA:** Perguntas frequentes com toggle animado, timer regressivo de 24h persistido no `localStorage` e footer de segurança.
