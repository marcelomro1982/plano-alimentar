// Plano alimentar — conteúdo transcrito do app original.
// Cada bloco de texto é um parágrafo; cada linha dentro do bloco é uma opção ("ou ...").

const SALADA = [
  "Salada (seguir essa recomendação: pelo menos 1 tipo de folha (exemplo: rúcula, alface, couve, acelga, espinafre) + legumes (exemplo: beterraba, cenoura, brócolis, couve flor, tomate, pimentão, abobrinha, berinjela etc)"
];
const AZEITE = ["Azeite de oliva extra virgem - 1 col sobremesa (para temperar a salada)"];
const CARBO = [
  "Arroz (Grama: 100)",
  "ou Batata, doce, cozida (Grama: 160)",
  "ou Batata, inglesa, cozida (Grama: 240)",
  "ou Abóbora, cozida (Grama: 260)",
  "ou Macarrão, cozido (Grama: 100)",
  "ou Mandioca, cozida (Grama: 100)"
];
const FEIJAO = ["Feijão", "ou Lentilha (Grama: 100)"];

const OBS_ALMOCO = [
  "1) O arroz deve ser feito sem óleo. Apenas com água e sal (pode colocar cúrcuma).",
  "2) O feijão e a lentilha devem ser feitos sem bacon, calabresa e banha. Pode colocar 1 tipo de carne para cozinhar junto. Use temperos naturais!",
  "3) Sobre a proteína: Cortes de carne bovina magros (patinho, coxão mole, coxão duro, alcatra). Frango: se escolher sobrecoxa - a pele deve ser retirada ANTES de assar. Peixe: pode ser feito cozido/assado/grelhado",
  "4) Para não enjoar, as proteínas podem ser feitas com molho vermelho -molho de tomate. Para cada porção colocado na sua dieta, usar 1 colher de sopa do molho de tomate (verificar marcas recomendadas)"
].join("\n");

const FRUTA_LANCHE = ["1 fruta: 100g uvas", "ou 200g morango", "ou 1 banana"];

const SUB_IOGURTE = {
  itens: [
    ["Iogurte desnatado Danone (1 copinho)"],
    ["Whey Nutrata (Grama: 30)"],
    FRUTA_LANCHE
  ],
  obs: "Iogurte com whey e fruta"
};

const SUB_OMELETE = {
  itens: [
    ["Ovo de galinha (Unidade: 4)"],
    ["Queijo tipo mussarela (Grama: 30)"],
    ["Adicionar vegetais - livre"],
    ["+ 1 fruta"]
  ],
  obs: "Omelete com queijo e vegetais"
};

const CAFE = {
  id: "cafe", nome: "Café da manhã", hora: "09:00",
  itens: [
    ["1 fruta -> 1 banana", "ou 1 maçã", "ou 150g morango"],
    ["Whey Nutrata (Grama: 30)"],
    ["Leite desnatado - 300ml"]
  ],
  obs: "Vitamina"
};

const ALMOCO_SEMANA = {
  id: "almoco", nome: "Almoço", hora: "12:00",
  itens: [SALADA, AZEITE, CARBO, FEIJAO, ["150g carne", "ou frango"]],
  obs: OBS_ALMOCO
};

const LANCHE_1430 = {
  id: "lanche1", nome: "Lanche da tarde", hora: "14:30",
  itens: [
    ["Ovo de galinha (Unidade: 3)", "ou 1 barrinha BOLD"],
    ["1 banana", "ou 1 laranja", "ou 1 maçã"]
  ]
};

const LANCHE_1730 = {
  id: "lanche2", nome: "Lanche da tarde", hora: "17:30",
  itens: [
    ["Pão Wickbold (Do forno) (Fatia: 2)"],
    ["Filé de frango (cozido) (Grama: 60)"],
    ["Colocar alface + tomate"],
    ["Queijo tipo mussarela (Fatia: 1)", "ou 1 col sopa de requeijão light"]
  ],
  obs: "Sanduíche (pão + frango + salada + queijo)",
  substituicoes: [SUB_IOGURTE]
};

const JANTAR_SEMANA = {
  id: "jantar", nome: "Jantar", hora: "19:30",
  itens: [SALADA, AZEITE, CARBO, ["120g carne", "ou frango"]]
};

const POS_JANTA = {
  id: "posjanta", nome: "Pós janta", hora: "21:00",
  itens: [
    ["Leite em pó desnatado (Colher De Sopa: 2)"],
    ["Whey Nutrata (Grama: 20)"]
  ],
  obs: "Doce"
};

const DIA_SEMANA = [CAFE, ALMOCO_SEMANA, LANCHE_1430, LANCHE_1730, JANTAR_SEMANA, POS_JANTA];

const DOMINGO = [
  {
    id: "almoco", nome: "Almoço", hora: "12:00",
    itens: [SALADA, AZEITE, CARBO, ["Churrasco (Grama: 500)"]],
    obs: OBS_ALMOCO
  },
  {
    id: "lanche", nome: "Lanche da tarde", hora: "16:00",
    itens: [FRUTA_LANCHE]
  },
  {
    id: "jantar", nome: "Jantar", hora: "19:30",
    itens: [SALADA, AZEITE, CARBO, ["150g carne", "ou frango"]],
    substituicoes: [SUB_OMELETE]
  }
];

// Índice 0 = Domingo ... 6 = Sábado (igual a Date.getDay())
const PLANO = [
  DOMINGO,
  DIA_SEMANA, // Segunda
  DIA_SEMANA, // Terça
  DIA_SEMANA, // Quarta
  DIA_SEMANA, // Quinta
  DIA_SEMANA, // Sexta
  DIA_SEMANA  // Sábado (não aparece no vídeo — segue o padrão dos dias úteis)
];

const DIAS_CURTO = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const DIAS_LONGO = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

// Texto da notificação de cada refeição (usado pelo app e pelo envio automático do GitHub)
function notificacaoDaRefeicao(r, data) {
  return {
    title: "🍽️ " + r.nome + " · " + r.hora,
    options: {
      body: "Hora da refeição! " + r.itens.map(b => b[0]).slice(0, 3).join(" • "),
      icon: "icon-192.png",
      badge: "icon-192.png",
      tag: "refeicao-" + data + "-" + r.id,
      data: { url: "./" }
    }
  };
}

if (typeof module !== "undefined") module.exports = { PLANO, notificacaoDaRefeicao };
