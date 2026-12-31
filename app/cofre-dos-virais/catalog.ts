// Grade do Instagram @eusoier de 30/12/2026, preservada em Publicacoes.csv.
// Os totais de 48 h foram informados pelo Matheus separadamente.
export const sceneRoot = "/cofre-dos-virais/cenas";
export const results = {
  views: "+25 milhões",
  followers: "+80 mil",
  time: "48 horas",
};

const legacy = {
  "pneu-furado": "pneu",
  "a-porta": "porta",
  "quem-ficou": "festa",
  "viagem-das-amigas": "viagem",
  "hoje-nao-da": "hoje",
};

function film(
  id: string,
  title: string,
  views: string,
  post: string,
  duration: string,
) {
  const oldId = Object.hasOwn(legacy, id)
    ? legacy[id as keyof typeof legacy]
    : null;
  return {
    id,
    title,
    views,
    duration,
    instagram: "https://www.instagram.com/reel/" + post + "/",
    poster: sceneRoot + "/" + id + ".webp",
    preview: sceneRoot + "/" + id + ".mp4",
    video:
      "/cofre-dos-virais/" +
      (oldId ? oldId + "-completo" : "filmes/" + id) +
      ".mp4",
  };
}

export const reels = [
  film("me-espera", "Volta pra casa · Ep. 3", "2,3 mi", "Dhi1eHpgRKd", "1:37"),
  film("na-frente", "O laço amarelo", "1,3 mi", "Dhix0BzuZVd", "1:36"),
  film("a-ultima-agua", "A última água", "909 mil", "DhikKDdOn_d", "1:15"),
  film("fora-da-foto", "Fora da foto", "666 mil", "DhhtOZnuWMd", "1:22"),
  film("vip-pra-sempre", "Comprei o clube", "637 mil", "DhguGF3Ajv4", "1:10"),
  film(
    "volta-pra-casa",
    "Volta pra casa · Ep. 1",
    "4,5 mi",
    "Dhg641MgSMr",
    "1:25",
  ),
  film(
    "volta-pra-casa-2",
    "Volta pra casa · Ep. 2",
    "1,4 mi",
    "DhiYwNwg255",
    "1:44",
  ),
  film(
    "viagem-das-amigas",
    "Viagem das amigas",
    "3,6 mi",
    "DheDr9eAHkZ",
    "1:01",
  ),
  film("pneu-furado", "O pneu furado", "2,5 mi", "DhbmulSg2Kh", "1:12"),
  film("a-porta", "A porta", "627 mil", "DhbuMRoAo6j", "1:13"),
  film("amanha-vo", "Amanhã, vô", "293 mil", "DhgfHDEgLVM", "1:19"),
  film("de-novo-mae", "De novo, mãe", "291 mil", "Dhjefu2u4Yj", "1:14"),
  film("esse-e-meu-pai", "Esse é meu pai", "230 mil", "DhjGZqAuGX9", "1:38"),
  film("quem-ficou", "Quem ficou", "210 mil", "Dhb1sFDgLOY", "0:56"),
  film("cg-velha", "Minha CG velha", "147 mil", "DhgSIJIA69B", "0:29"),
  film("hoje-nao-da", "Hoje não dá", "117 mil", "DhedJwhAEWU", "0:33"),
];
export type Film = (typeof reels)[number];
