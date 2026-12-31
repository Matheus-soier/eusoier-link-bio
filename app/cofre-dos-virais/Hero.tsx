import { ArrowDown, ArrowUpRight, TrendingUp } from "lucide-react";
import { Wordmark } from "./CofreFooter";
import { results, sceneRoot } from "./catalog";
import ui from "./cinema.module.css";
import HeroCarousel from "./HeroCarousel";
import { Marquee } from "./promotion";

export default function Hero() {
  return (
    <>
      <header className={ui.header}>
        <div className={ui.bound}>
          <Wordmark />
          <nav aria-label="Nesta página">
            <a href="#reels">Novelinhas</a>
            <a href="#como">Como funciona</a>
            <a href="#grade">Aulas</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <a
            className={ui.author}
            href="https://www.instagram.com/eusoier/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Matheus Soier no Instagram"
          >
            <img
              src={sceneRoot + "/matheus.jpg"}
              width={34}
              height={34}
              alt=""
            />
            @eusoier <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
      </header>
      <section className={ui.hero} aria-labelledby="promessa">
        <div className={ui.bound}>
          <HeroCarousel />
          <div className={ui.message}>
            <h1 id="promessa">
              Ganhe dinheiro com <em>novelinhas 3D.</em>
            </h1>
            <p>
              Eu te ensino a criar e vender histórias com IA, sem aparecer e sem
              saber desenhar.
            </p>
            <div className={ui.proof}>
              <div className={ui.when}>
                <TrendingUp size={16} aria-hidden /> Meus resultados em{" "}
                {results.time}
              </div>
              <dl>
                <div>
                  <dt>de visualizações</dt>
                  <dd>{results.views}</dd>
                </div>
                <div>
                  <dt>novos seguidores</dt>
                  <dd>{results.followers}</dd>
                </div>
              </dl>
            </div>
            <a href="#reels" className={ui.cta}>
              Ver as novelinhas{" "}
              <ArrowDown size={19} strokeWidth={2.25} aria-hidden />
            </a>
          </div>
        </div>
      </section>
      <div className={ui.ribbon}>
        <Marquee />
      </div>
    </>
  );
}
