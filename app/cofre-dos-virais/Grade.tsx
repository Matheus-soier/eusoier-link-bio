import { ChevronDown, Film, Link2 } from "lucide-react";
import layout from "./cofre.module.css";
import s from "./grade.module.css";

const modules = [
  {
    title: "Comece por aqui",
    outcome: "Separe os materiais e planeje seu primeiro episódio.",
    lessons: ["Como usar o Cofre", "Quanto custa criar uma novelinha"],
  },
  {
    title: "A história",
    outcome:
      "Transforme uma lembrança sua em uma história com diálogos e uma virada.",
    lessons: ["O roteiro e o final da história", "Planos e falas"],
  },
  {
    title: "O personagem",
    outcome: "Crie um personagem que seus amigos reconheçam de cara.",
    lessons: ["Sua foto vira desenho", "O personagem, a mãe e o quarto"],
  },
  {
    title: "A animação em 3D",
    outcome: "Dê movimento às cenas e corrija o que saiu errado.",
    lessons: [
      "O primeiro teste",
      "Os detalhes da cena",
      "Como revisar e corrigir a animação",
      "A continuação e os erros mais comuns",
    ],
  },
  {
    title: "Montar e postar",
    outcome:
      "Junte as cenas, escolha a música e publique sua primeira novelinha.",
    lessons: ["Montar o episódio", "A música da cena", "Postar o episódio"],
  },
  {
    title: "Histórias que seguram",
    outcome:
      "Use 5 modelos de história pra prender a atenção desde os primeiros segundos.",
    lessons: [
      "Referências que já funcionaram",
      "Um vídeo segundo a segundo",
      "Os 5 modelos de história",
      "Os três primeiros segundos",
      "Piada curta ou drama",
    ],
  },
  {
    title: "Testar e analisar",
    outcome:
      "Analise 5 vídeos meus e aprenda a usar os números pra decidir o que mudar no próximo.",
    lessons: [
      "Testar com quem ainda não te segue",
      "Ler os números e decidir",
      "A análise dos cinco vídeos",
    ],
  },
  {
    title: "Produzir mais rápido",
    outcome:
      "Use o kit de produção pra economizar tempo nas tarefas que se repetem.",
    lessons: ["Como preparar o kit", "Um episódio com o kit de produção"],
  },
  {
    title: "Ganhar Dinheiro",
    outcome:
      "Aprenda a oferecer uma novelinha a um negócio local, definir o preço e combinar a entrega.",
    lessons: ["Vender o serviço", "Outros caminhos e o seu plano"],
    materials: "Mensagens prontas, modelo de acordo e plano de 30 dias.",
  },
];

const groups = [
  { title: "Básico e Completo", start: 0, end: 5, label: "13 aulas" },
  {
    title: "Só no Completo",
    start: 5,
    end: modules.length,
    label: "+12 aulas",
  },
];

export default function Grade() {
  return (
    <section className={s.grade} id="grade" aria-labelledby="titulo-grade">
      <div className={layout.width}>
        <div className={s.intro}>
          <p className={layout.label}>
            <Film size={18} aria-hidden /> Por dentro do Cofre
          </p>
          <h2 id="titulo-grade">
            25 aulas em <em>9 módulos.</em>
          </h2>
          <p>
            O Básico inclui as 13 aulas dos módulos 1 a 5. O Completo inclui as
            25 aulas. Abra cada módulo pra ver o que tem dentro.
          </p>
        </div>
        <div className={s.columns}>
          {groups.map(({ title, start, end, label }) => (
            <div className={s.group} key={title}>
              <h3>
                {title} <span>{label}</span>
              </h3>
              {modules.slice(start, end).map((item, index) => {
                const number = start + index + 1;
                return (
                  <details
                    key={item.title}
                    data-module={number}
                    className={item.materials ? s.featured : undefined}
                  >
                    <summary>
                      <span className={s.number}>
                        <span className="sr-only">Módulo </span>
                        {String(number).padStart(2, "0")}
                      </span>
                      <span className={s.copy}>
                        <strong>{item.title}</strong>
                        <span>{item.outcome}</span>
                        {item.materials && (
                          <span className={s.materials}>{item.materials}</span>
                        )}
                      </span>
                      <ChevronDown aria-hidden size={19} />
                    </summary>
                    <ol>
                      {item.lessons.map((lesson, i) => (
                        <li key={lesson}>
                          <span>
                            {number}.{i + 1}
                          </span>
                          {lesson}
                        </li>
                      ))}
                    </ol>
                  </details>
                );
              })}
            </div>
          ))}
        </div>
        <aside className={s.extra}>
          <Link2 size={22} aria-hidden />
          <p>
            <strong>Extra nos dois planos.</strong> Além das videoaulas, você
            recebe 3 aulas em texto pra se afiliar ao Cofre e divulgar seu link
            com o kit de artes e mensagens.
          </p>
        </aside>
      </div>
    </section>
  );
}
