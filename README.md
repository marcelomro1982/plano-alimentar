# Plano Alimentar

Aplicativo web (PWA) com o plano alimentar semanal: refeições por dia, horários, observações, substituições e registro das refeições feitas.

## Como usar no celular

1. Abra o link do GitHub Pages do repositório no navegador do celular.
2. **iPhone (Safari):** Compartilhar → *Adicionar à Tela de Início*.
   **Android (Chrome):** menu ⋮ → *Instalar app* / *Adicionar à tela inicial*.
3. O app abre em tela cheia e funciona offline.

## Funcionalidades

- Abas Dom–Sáb (abre no dia de hoje; deslize para os lados para trocar de dia)
- Cartões de refeição que abrem/fecham pela setinha
- **Registrar refeição** / **Registrar substituição** (fica salvo no próprio aparelho; toque de novo para desfazer)
- Tela de **Substituições** com todas as trocas permitidas

## Como alterar a dieta

Toda a dieta está em [`dieta.js`](dieta.js). Edite os textos, horários ou itens e faça commit — o GitHub Pages atualiza o app sozinho.

> Observação: o sábado não aparece no vídeo original, então ele segue o mesmo cardápio dos dias úteis. Ajuste em `PLANO[6]` se for diferente.

## Lembretes (notificações nos horários das refeições)

Toque no 🔔 no topo do app → **Ativar lembretes**. No iPhone, o app precisa estar instalado na Tela de Início (iOS 16.4+).

Os avisos são enviados pelo GitHub Actions ([`.github/workflows/lembretes.yml`](.github/workflows/lembretes.yml)) nos horários da dieta (fuso de São Paulo). Precisa de dois segredos em **Settings → Secrets and variables → Actions**:

| Nome | Valor |
|---|---|
| `VAPID_PRIVATE_KEY` | chave privada das notificações (gerada junto com o app) |
| `PUSH_SUBSCRIPTIONS` | o código mostrado no app depois de ativar os lembretes (vários aparelhos: um código por linha) |

Para testar: aba **Actions** → *Lembretes das refeições* → **Run workflow**.

> O agendador do GitHub pode atrasar alguns minutos. Em repositórios sem nenhuma atividade por 60 dias, o GitHub pausa os agendamentos — basta reativar na aba Actions.
