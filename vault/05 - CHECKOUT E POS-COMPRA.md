# 🛒 05 — CHECKOUT E PÓS-COMPRA (Cakto)

> Configuração realizada via API em produção em 2026-09-04

---

## ✅ Produto Principal

| Campo | Valor |
|-------|-------|
| **Nome** | 21 Dias para Parar de Fumar — Guia Prático |
| **ID do Produto** | 24aed488-a152-41d3-8b72-51448c1cde17 |
| **Short ID** | 5FDxfGC |
| **Status** | ✅ Ativo |
| **Tipo** | Pagamento único |
| **Garantia** | 7 dias |
| **Suporte** | lucasferreira030427@gmail.com |

---

## 💳 Ofertas Criadas

| Plano | ID da Oferta | Preço | Link de Checkout |
|-------|-------------|-------|-----------------|
| **Básico** — E-book Completo | 5uc8s32 | R$ 29,90 | https://pay.cakto.com.br/5uc8s32 |
| **Completo** — E-book + Bônus ⭐ PADRÃO | ekr32gv | R$ 39,90 | https://pay.cakto.com.br/ekr32gv |
| **VIP** — Tudo + Grupo WhatsApp | mif79qn | R$ 49,90 | https://pay.cakto.com.br/mif79qn |

> O plano **Completo** (ekr32gv) é a oferta padrão do produto.

---

## 🎁 Order Bump (no checkout)

| Campo | Valor |
|-------|-------|
| **ID** | 9KXWZA7 |
| **Produto** | Superando os Gatilhos do Vício |
| **ID Produto Bump** | 62559dbe-e63c-43a5-935d-b838b2737460 |
| **Oferta** | mzun6ma |
| **Preço** | R$ 19,90 |
| **Texto CTA** | SIM! Quero também por R$ 19,90 |
| **Posição** | 1 (primeiro no checkout) |

---

## 🔼 Upsells a Configurar Manualmente

> ⚠️ A API Cakto não expõe endpoint de upsell pós-compra — deve ser configurado via painel.

| Produto | Preço | Ação |
|---------|-------|------|
| Mini Curso "Vida Saudável Após Parar de Fumar" | R$ 59,90 | Criar produto + configurar como upsell no painel |
| Guia Nutricional para Ex-fumantes (downsell) | R$ 39,90 | Criar produto + configurar como downsell |

---

## 🔗 Links de Checkout Prontos para Usar

`
Básico:   https://pay.cakto.com.br/5uc8s32
Completo: https://pay.cakto.com.br/ekr32gv  ← usar na landing page como CTA principal
VIP:      https://pay.cakto.com.br/mif79qn
`

---

## ⚙️ Próximas Configurações (via Painel Cakto)

- [ ] Fazer upload do PDF do e-book e bônus como entrega
- [ ] Configurar emailAccessLink com o link de entrega dos arquivos
- [ ] Adicionar Pixel do Meta nas configurações de tracking
- [ ] Criar e configurar upsell pós-compra (Mini Curso R,90)
- [ ] Criar página de agradecimento/pós-compra customizada
- [ ] Testar fluxo completo de compra (usar cartão de teste)

---

## 💡 Recomendações de Otimização do Checkout

1. **Ativar pré-seleção do order bump** (autoSelectOrderBumps) — aumenta conversão em ~20%
2. **Configurar recuperação de carrinho abandonado por WhatsApp** (whatsappAbandonmentRecovery)
3. **Usar o plano Completo como âncora visual** — mostrar R,90 como "mais popular" na landing page
4. **Definir descrição na fatura do cartão** como "21DIAS*FUMAR" — reduz chargebacks
5. **Ativar confirmação de e-mail** (confirmEmail: true) — reduz erros de digitação
