// Envia a notificação da refeição mais próxima do horário atual (fuso de São Paulo).
// Roda pelo GitHub Actions (.github/workflows/lembretes.yml).
const webpush = require("web-push");
const { PLANO, notificacaoDaRefeicao } = require("../dieta.js");

const JANELA_MIN = 45; // o agendador do GitHub costuma atrasar alguns minutos

function agoraEmSaoPaulo() {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23"
    }).formatToParts(new Date()).map(x => [x.type, x.value])
  );
  const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
  return { dia, data: `${p.year}-${p.month}-${p.day}`, minutos: +p.hour * 60 + +p.minute };
}

async function main() {
  const { dia, data, minutos } = agoraEmSaoPaulo();
  const forcar = process.env.TESTE === "true";

  let refeicao = null, menor = Infinity;
  for (const r of PLANO[dia]) {
    const [h, m] = r.hora.split(":").map(Number);
    const dif = minutos - (h * 60 + m);
    if (dif >= -10 && dif <= JANELA_MIN && Math.abs(dif) < menor) { refeicao = r; menor = Math.abs(dif); }
  }
  if (forcar) refeicao = { id: "teste", nome: "Teste de lembrete", hora: "agora", itens: [["Se você recebeu isto, os lembretes estão funcionando ✅"]] };
  if (!refeicao) { console.log(`Nenhuma refeição perto deste horário (${data}, dia ${dia}, ${Math.floor(minutos / 60)}:${String(minutos % 60).padStart(2, "0")}).`); return; }

  console.log(`Refeição: ${refeicao.nome} (${refeicao.hora}) — ${data}`);
  const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, PUSH_SUBSCRIPTIONS } = process.env;
  if (!VAPID_PRIVATE_KEY || !PUSH_SUBSCRIPTIONS) {
    console.log("Segredos VAPID_PRIVATE_KEY e/ou PUSH_SUBSCRIPTIONS não configurados — nada enviado.");
    return;
  }
  webpush.setVapidDetails("https://github.com/baxada1marcelo-alt/plano-alimentar", VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);

  // Aceita um código só, vários em uma lista [...], ou um por linha
  const texto = PUSH_SUBSCRIPTIONS.trim();
  let assinaturas;
  try { const j = JSON.parse(texto); assinaturas = Array.isArray(j) ? j : [j]; }
  catch (e) { assinaturas = texto.split(/\n+/).filter(Boolean).map(l => JSON.parse(l)); }

  const n = notificacaoDaRefeicao(refeicao, data);
  const payload = JSON.stringify(n);
  let falhas = 0;
  for (const s of assinaturas) {
    try { await webpush.sendNotification(s, payload, { TTL: 3600, urgency: "high" }); }
    catch (e) { falhas++; console.error("Falha ao enviar:", e.statusCode, e.body || e.message); }
  }
  console.log(`Enviado: "${n.title}" para ${assinaturas.length - falhas}/${assinaturas.length} aparelho(s).`);
  if (falhas === assinaturas.length) process.exit(1);
}

main().catch(e => { console.error(e); process.exit(1); });
