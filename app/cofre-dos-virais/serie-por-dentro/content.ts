// Oferta de pós-compra do Cofre. A Hubla traz o comprador pra cá depois do pagamento.
export const price = 97;
// Link de 1 clique da oferta A Série por Dentro: a Hubla reconhece quem acabou de
// comprar, a pessoa escolhe as parcelas e confirma. Sem compra, abre o checkout.
export const checkout =
  "https://pay.hubla.com.br/fDbKs6Njb0QZqyavff7d/fast-checkout?plan=fDbKs6Njb0QZqyavff7d_one_time_9700_BRL";
export const members = "https://app.hub.la";
export const refund =
  "https://help.hub.la/hc/pt-br/como-solicitar-reembolso-na-hubla";
export const media = "/cofre-dos-virais/serie";

// Números do painel do Instagram @eusoier em 2 de janeiro de 2027.
export const parts = [
  { views: "4,7 mi", title: "Ele quer voltar pra mim!" },
  { views: "1,6 mi", title: "Pedi pra todos voltarem!" },
  { views: "3,9 mi", title: "Ela tá me esperando no céu!" },
];

// Blocos da parte 1, medidos no vídeo publicado (84 segundos).
export const beats = [
  {
    name: "Piada",
    from: 0,
    to: 16,
    at: "0:04",
    text: "São quatro piadas em 16 segundos. Elas ensinam a regra da fila: todo bicho ali quer virar gente.",
    alt: "Farofa na fila do céu, ao lado do gato Chumbo",
  },
  {
    name: "Pedido",
    from: 16,
    to: 30,
    at: "0:17",
    text: "“Quero voltar pra ele.” Você ainda não sabe quem é ele, e fica pra descobrir.",
    alt: "Farofa sentado na nuvem, olhando pra frente",
  },
  {
    name: "Lembrança",
    from: 30,
    to: 52,
    at: "0:45",
    text: "“Parceiros?” O dono estende a mão na primeira venda. Guarda essa palavra.",
    alt: "O dono, emocionado, estende a mão pro Farofa",
  },
  {
    name: "Virada",
    from: 52,
    to: 58,
    at: "0:54",
    text: "O mesmo carimbo da piada desce de novo. Antes ele fazia rir.",
    alt: "O anjo carimba APROVADO na ficha do Farofa",
  },
  {
    name: "Reencontro",
    from: 58,
    to: 84,
    at: "1:10",
    text: "“Parceiros?” A mão é a mesma, a palavra também. Quem responde é a patinha branca.",
    alt: "O filhote levanta a pata branca pra mão do dono",
  },
];

export const modules = [
  {
    title: "Por que o cachorro estourou",
    text: "As três partes abertas, cena por cena.",
    lessons: [
      ["Dez milhões em três vídeos", "3:17"],
      ["Parte 1, segundo a segundo", "4:08"],
      ["Parte 2: continuar sem repetir", "3:28"],
      ["Parte 3: o vídeo que anda sozinho", "3:21"],
      ["A copy: fala, capa e legenda", "3:05"],
      ["Os personagens", "2:48"],
      ["A montagem e a edição", "2:57"],
    ],
  },
  {
    title: "Uma história do zero",
    text: "A história da vó, da primeira frase à capa.",
    lessons: [
      ["A ideia em uma frase", "2:52"],
      ["O roteiro, da versão 1 à final", "3:09"],
      ["Fichas, cenários e rascunhos", "2:42"],
      ["O pedido, linha por linha", "3:13"],
      ["Gerar, conferir e consertar", "2:59"],
      ["Montar, fazer a capa e fechar", "4:16"],
    ],
  },
  {
    title: "Agora vira série",
    text: "Três finais, três capas e o dia de postar.",
    lessons: [
      ["Três partes e a postagem", "2:47"],
      ["O seu plano de duas semanas", "2:13"],
    ],
  },
];

export const files = [
  [
    "Os mapas do cachorro",
    "As três partes em blocos, com o tempo e a fala que segura cada um.",
  ],
  ["O roteiro inteiro da vó", "Os 103 segundos da parte 1, fala por fala."],
  [
    "Os 13 pedidos",
    "O texto completo que gerou cada cena, com o rascunho do lado.",
  ],
  [
    "O pedido modelo",
    "As nove partes em branco, pra você preencher com a sua história.",
  ],
  [
    "A ficha da sua série",
    "Ideia, personagens, blocos, capas e o plano de 14 dias.",
  ],
  [
    "A história do seu Nelson",
    "Roteiro, pedidos e 19 imagens prontas pra você treinar antes da sua.",
  ],
];

export const questions: [string, string][] = [
  [
    "Comprei só o Básico. Serve pra mim?",
    "Serve. O Cofre te mostra as ferramentas e o primeiro vídeo. Aqui você aprende a montar a história: o que entra em cada segundo, o que cada personagem quer e como deixar gente esperando a próxima parte.",
  ],
  [
    "Vou ter as mesmas views?",
    "Isso eu não prometo. Os números são do meu perfil, que já tinha público, e cada vídeo anda de um jeito. Você leva o processo inteiro pra usar nas suas histórias.",
  ],
  [
    "Pago mais alguma coisa?",
    "O curso é um pagamento só, sem mensalidade. Os créditos da IA que gera as imagens e os vídeos são à parte, igual no Cofre.",
  ],
  [
    "Onde eu assisto?",
    "Na Hubla, com o mesmo e-mail da compra do Cofre. Dá pra assistir e ler os arquivos pelo celular.",
  ],
];
