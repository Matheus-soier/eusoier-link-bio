import LegalPage, { legalMetadata } from "../LegalPage";
import { company, Contact, documents, root } from "../CofreFooter";

export { viewport } from "../LegalPage";

export const metadata = legalMetadata(
  "privacy",
  "Como a SINAPSE usa os dados de quem visita a página do Cofre dos Virais, compra o material ou solicita atendimento.",
);

export default function Privacy() {
  return (
    <LegalPage
      current="privacy"
      intro="Você pode ver a página e comparar os planos sem preencher um cadastro. Aqui explicamos quais dados entram em cada etapa, da visita ao uso do guia, e como exercer seus direitos."
      chapters={[
        {
          id: "responsavel",
          title: "Quem trata seus dados",
          content: (
            <>
              <p>
                A <strong>{company.name}</strong>, CNPJ {company.id}, é a
                controladora dos dados que usa para oferecer o Cofre dos Virais,
                entregar o material, prestar atendimento e cumprir obrigações
                legais.
              </p>
              <p>
                Para assuntos de privacidade, escreva para <Contact />. Nosso
                endereço comercial é {company.address}.
              </p>
            </>
          ),
        },
        {
          id: "visita",
          title: "Visita à página e cookies",
          content: (
            <>
              <p>
                Para exibir a página e proteger o site contra falhas e abusos, a
                hospedagem pode processar dados técnicos como endereço IP, data
                e hora, página solicitada, tipo de navegador e dispositivo.
                Usamos a Vercel para hospedar o site.
              </p>
              <p>
                As prévias dos Reels são exibidas pelo próprio site. O
                comparador funciona no navegador e o cronômetro reinicia a cada
                abertura, sem salvar um identificador do visitante para essa
                contagem.
              </p>
              <p>
                Se você chegar por um link de campanha, parâmetros de origem,
                meio, campanha, termo e conteúdo (UTMs) podem seguir no link de
                pagamento. Eles ajudam a identificar de onde vieram as vendas.
              </p>
              <p>
                Só com seu consentimento ativamos o Pixel da Meta na página de
                vendas para medir o desempenho dos anúncios. A Meta pode receber
                o endereço da página, o IP, informações do navegador, a visita,
                a visualização do produto e o clique para ir ao pagamento, com o
                código da oferta, o valor e a moeda. O pixel pode gravar cookies
                como <code>_fbp</code> e <code>_fbc</code>. Se você aceitar, o
                identificador de clique do anúncio (<code>fbclid</code>) também
                pode seguir no link para o pagamento.
              </p>
              <p>
                Você pode recusar e continuar a compra. Guardamos sua escolha no
                armazenamento local deste navegador, quando disponível. Para
                mudar de ideia ou retirar o consentimento, use{" "}
                <a href={root + "#cookies"}>Preferências de cookies</a> no
                rodapé da página de vendas. Se limpar os dados do site ou mudar
                de navegador, pode ser necessário escolher de novo.
              </p>
            </>
          ),
        },
        {
          id: "compra",
          title: "Compra, acesso e atendimento",
          content: (
            <>
              <p>
                A Hubla recebe os dados que você informa no pagamento, processa
                a compra e administra a área de membros. A SINAPSE pode receber
                dados como nome, e-mail, telefone, CPF ou CNPJ, identificação do
                pedido, plano escolhido, valor e situação do pagamento ou
                reembolso.
              </p>
              <p>
                O pagamento acontece no ambiente da Hubla, que tem suas próprias
                configurações de rastreamento. A escolha de cookies da página de
                vendas vale apenas para ela. Para medir os anúncios, a
                integração da Hubla com a Meta pode enviar dados de navegação,
                identificadores e eventos como início do preenchimento e compra
                aprovada, incluindo valor e moeda. Consulte as políticas da{" "}
                <a href="https://lp.hubla.com.br/politica-privacidade">Hubla</a>{" "}
                e da <a href="https://www.facebook.com/privacy/policy/">Meta</a>
                .
              </p>
              <p>
                Usamos essas informações para localizar a compra, liberar o
                acesso, emitir documentos fiscais, atender pedidos de suporte e
                tratar reembolsos. Se você falar conosco, também usamos seu
                endereço de e-mail, a mensagem e os anexos que enviar para
                responder.
              </p>
              <p>
                As bases legais incluem os procedimentos que você pede antes da
                compra, a execução do contrato, o cumprimento de obrigações
                legais ou regulatórias e o exercício regular de direitos. Para a
                segurança do site e a análise da origem das vendas por UTMs,
                consideramos o legítimo interesse, respeitando seus direitos e
                expectativas.
              </p>
            </>
          ),
        },
        {
          id: "guia",
          title: "Guia, fotos e ferramentas de IA",
          content: (
            <>
              <p>
                O guia baixado funciona no seu dispositivo. Se o navegador
                permitir, ele salva localmente quais etapas você marcou. Você
                pode desmarcá-las ou limpar os dados locais do navegador. Salve
                os textos que personalizar antes de fechar o guia.
              </p>
              <p>
                O guia não envia suas fotos ou os textos que você edita para a
                SINAPSE. Se você copiar um pedido ou enviar uma imagem para uma
                ferramenta de IA, esse serviço tratará o conteúdo conforme as
                regras dele. Confira as configurações de privacidade e só use
                imagens que você tenha autorização para enviar.
              </p>
            </>
          ),
        },
        {
          id: "compartilhamento",
          title: "Compartilhamento e conservação",
          content: (
            <>
              <p>
                Compartilhamos os dados necessários com prestadores de
                hospedagem, pagamento, distribuição do material, atendimento e
                contabilidade, conforme a atividade de cada um. Também podemos
                fornecê-los a autoridades quando houver obrigação legal.
              </p>
              <p>
                Alguns prestadores podem processar dados fora do Brasil. Nessas
                situações, aplicam-se as regras de transferência internacional
                previstas na legislação brasileira. Consulte os avisos de
                privacidade da{" "}
                <a href="https://vercel.com/legal/privacy-notice">Vercel</a> e
                da{" "}
                <a href="https://lp.hubla.com.br/politica-privacidade">Hubla</a>{" "}
                para conhecer as práticas de cada serviço.
              </p>
              <p>
                Mantemos os registros necessários durante a prestação do serviço
                e o atendimento. Depois disso, conservamos o que for necessário
                pelos prazos fiscais e legais aplicáveis ou para o exercício de
                direitos. Encerradas essas finalidades, os dados são eliminados
                ou anonimizados.
              </p>
            </>
          ),
        },
        {
          id: "direitos",
          title: "Como exercer seus direitos",
          content: (
            <>
              <p>
                Pelo e-mail <Contact />, você pode pedir confirmação do
                tratamento, acesso, correção, informações sobre compartilhamento
                e, nos casos previstos em lei, portabilidade, anonimização,
                bloqueio ou exclusão dos dados. Também pode se opor a um
                tratamento irregular ou revogar um consentimento que tenha dado.
              </p>
              <p>
                Diga o que precisa e, se o assunto envolver uma compra, use o
                e-mail do pedido. Podemos pedir informações adicionais para
                confirmar sua identidade. Evite enviar senhas, dados de cartão
                ou cópias de documentos no primeiro contato.
              </p>
              <p>
                Você também pode procurar a{" "}
                <a href="https://www.gov.br/anpd/pt-br">ANPD</a> ou os órgãos de
                defesa do consumidor. Consulte a{" "}
                <a href="https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html">
                  Lei Geral de Proteção de Dados
                </a>{" "}
                e os <a href={documents.terms.path}>Termos de Uso do Cofre</a>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
