import { ChevronDown, Film } from "lucide-react";
import layout from "../cofre-dos-virais/cofre.module.css";
import s from "../cofre-dos-virais/grade.module.css";

const modules = [
  {
    title: "Empieza aquí",
    outcome: "Separa los materiales y planea tu primer episodio.",
    lessons: ["Cómo usar el Cofre", "Cuánto cuesta crear una mininovela"],
  },
  {
    title: "La historia",
    outcome:
      "Convierte un recuerdo tuyo en una historia con diálogos y un giro.",
    lessons: ["El guion empieza por el final", "Planos y diálogos"],
  },
  {
    title: "El personaje",
    outcome: "Crea un personaje que tus amigos reconozcan al instante.",
    lessons: ["Tu foto se vuelve dibujo", "El personaje, la mamá y el cuarto"],
  },
  {
    title: "La animación en 3D",
    outcome: "Dales movimiento a las escenas y corrige lo que salió mal.",
    lessons: [
      "La primera prueba",
      "Los detalles de la escena",
      "Generar, revisar y corregir",
      "La continuación y los defectos comunes",
    ],
  },
  {
    title: "Montar y publicar",
    outcome:
      "Une las escenas, elige la música y publica tu primera mininovela.",
    lessons: [
      "Montar el episodio",
      "La música de la escena",
      "Publicar el episodio",
    ],
  },
  {
    title: "Historias que enganchan",
    outcome:
      "Usa 5 estructuras de historia para atrapar la atención desde los primeros segundos.",
    lessons: [
      "Referencias que ya funcionaron",
      "Un video, segundo a segundo",
      "Las cinco estructuras",
      "Los tres primeros segundos",
      "Chiste corto o drama",
    ],
  },
  {
    title: "Probar y analizar",
    outcome:
      "Analiza 5 videos míos y aprende a usar los números para decidir qué cambiar en el próximo.",
    lessons: [
      "Probar con quien aún no te sigue",
      "Leer los números y decidir",
      "El análisis de los cinco videos",
    ],
  },
  {
    title: "Producir más rápido",
    outcome:
      "Usa el kit de producción para ahorrar tiempo en las tareas que se repiten.",
    lessons: ["Cómo preparar el kit", "Un episodio con el kit de producción"],
  },
  {
    title: "Ganar dinero",
    outcome:
      "Aprende a ofrecerle una mininovela a un negocio local, definir el precio y acordar la entrega.",
    lessons: ["Vender el servicio", "Otros caminos y tu plan"],
    materials: "Mensajes listos, modelo de acuerdo y plan de 30 días.",
  },
];

const groups = [
  { title: "Básico y Completo", start: 0, end: 5, label: "13 clases" },
  {
    title: "Solo en el Completo",
    start: 5,
    end: modules.length,
    label: "+12 clases",
  },
];

export default function Grade() {
  return (
    <section className={s.grade} id="clases" aria-labelledby="titulo-clases">
      <div className={layout.width}>
        <div className={s.intro}>
          <p className={layout.label}>
            <Film size={18} aria-hidden /> Por dentro del Cofre
          </p>
          <h2 id="titulo-clases">
            25 clases en <em>9 módulos.</em>
          </h2>
          <p>
            El Básico incluye las 13 clases de los módulos 1 a 5. El Completo
            incluye las 25. Abre cada módulo para ver qué trae.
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
      </div>
    </section>
  );
}
