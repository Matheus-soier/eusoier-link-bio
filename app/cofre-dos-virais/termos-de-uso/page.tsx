import LegalPage, { legalMetadata } from "../LegalPage";
import { company, Contact, documents, root } from "../CofreFooter";

export { viewport } from "../LegalPage";

export const metadata = legalMetadata(
  "terms",
  "Consulte os planos, o pagamento, o acesso ao material do Cofre dos Virais, as regras de uso e o caminho para pedir reembolso.",
);

export default function Terms() {
  return (
    <LegalPage
      current="terms"
      intro="Antes de comprar, confira o que você recebe, como acessar os arquivos e como pedir ajuda ou reembolso. Estas condições se aplicam ao Cofre dos Virais."
      chapters={[
        {
          id: "produto",
          title: "O que você recebe",
          content: (
            <>
              <p>
                A <strong>{company.name}</strong>, CNPJ {company.id}, oferece o
                Cofre dos Virais, um material digital de Matheus Soier para
                aprender a criar histórias animadas em 3D.
              </p>
              <ul>
                <li>
                  <strong>Curso Básico.</strong> Guia interativo, material de
                  apoio para o personagem, modelos editáveis e o exercício “O
                  Despertador”, uma história de 30 segundos.
                </li>
                <li>
                  <strong>Curso Completo.</strong> Todo o Básico, mais material
                  para desenvolver três ideias de episódio, cinco modelos de
                  história, doze soluções para problemas comuns e recursos para
                  o controle de custos.
                </li>
              </ul>
              <p>
                O curso inclui uma aula em vídeo na área de membros e os
                materiais do plano escolhido. As cenas e os Reels da página são
                exemplos. A compra não inclui a produção de um vídeo sob
                encomenda, assinaturas de terceiros ou créditos de IA.
              </p>
            </>
          ),
        },
        {
          id: "pagamento",
          title: "Escolha do plano e pagamento",
          content: (
            <>
              <p>
                A compra é única, sem mensalidade. Confira os{" "}
                <a href={root + "#planos"}>planos e preços à vista</a>. Ao
                escolher o Básico, você pode receber uma oferta do Completo. É
                possível seguir com o Básico ou escolher a condição especial.
                Você paga apenas pelo plano confirmado no checkout.
              </p>
              <p>
                A Hubla processa o pagamento. Antes de confirmar, confira o
                produto, o e-mail, o valor total e a forma de pagamento. Se você
                parcelar, os juros ficam a seu cargo. Verifique o número de
                parcelas, o valor de cada uma e o total com acréscimos.
              </p>
            </>
          ),
        },
        {
          id: "acesso",
          title: "Como acessar o material",
          content: (
            <>
              <p>
                Após a confirmação do pagamento, entre na área de membros da
                Hubla com o e-mail usado na compra. Você pode assistir à aula em
                vídeo ali mesmo. Para acessar o guia, baixe o arquivo ZIP do
                plano escolhido, extraia o conteúdo e abra{" "}
                <strong>Abrir-guia.html</strong> no navegador.
              </p>
              <p>
                Se o celular mostrar apenas uma prévia, use os arquivos de texto
                do pacote ou abra o guia em um computador. Salve uma cópia dos
                pedidos personalizados antes de fechar o guia.
              </p>
              <p>
                O desafio de 48 horas é uma proposta de exercício. O relógio
                recomeça a cada abertura da página e não altera o preço, a
                duração do acesso ou o prazo de reembolso.
              </p>
            </>
          ),
        },
        {
          id: "uso",
          title: "Uso dos arquivos e serviços externos",
          content: (
            <>
              <p>
                Você pode adaptar os modelos para criar e publicar suas próprias
                histórias. A compra não transfere a titularidade dos materiais
                do Cofre. Não revenda, distribua ou publique os arquivos do
                curso sem autorização e mantenha seus dados de acesso em
                segurança.
              </p>
              <p>
                Os serviços externos têm preços, limites e regras próprias.
                Confira os custos antes de usar cada serviço. Use fotos, vozes,
                músicas e outros materiais com as permissões necessárias e
                observe as regras da plataforma em que publicar.
              </p>
              <p>
                Os exemplos de alcance são resultados anteriores. A compra não
                garante visualizações, seguidores, faturamento nem um resultado
                idêntico ao dos exemplos.
              </p>
            </>
          ),
        },
        {
          id: "reembolso",
          title: "Garantia e reembolso",
          content: (
            <>
              <p>
                Você pode pedir o reembolso integral da primeira compra do Cofre
                em até <strong>7 dias corridos</strong>, contados a partir do
                dia seguinte à compra. Não precisa concluir o exercício para
                fazer o pedido.
              </p>
              <p>
                Acesse o{" "}
                <a href="https://app.hubla.com.br/refund">
                  formulário de reembolso da Hubla
                </a>{" "}
                e tenha em mãos o e-mail da compra e o identificador da fatura.
                Consulte o{" "}
                <a href="https://help.hub.la/hc/pt-br/como-solicitar-reembolso-na-hubla">
                  passo a passo
                </a>{" "}
                ou envie seu pedido para <Contact />.
              </p>
              <p>
                A devolução segue os prazos do meio de pagamento. A garantia não
                limita os direitos previstos no{" "}
                <a href="https://www2.camara.leg.br/legin/fed/lei/1990/lei-8078-11-setembro-1990-365086-normaatualizada-pl.html">
                  Código de Defesa do Consumidor
                </a>
                , inclusive em caso de problemas com a entrega ou o acesso.
              </p>
            </>
          ),
        },
        {
          id: "atendimento",
          title: "Atendimento e privacidade",
          content: (
            <>
              <p>
                Para dúvidas sobre a compra, o acesso ou a nota fiscal, escreva
                para <Contact />. Informe o e-mail da compra e, se possível, o
                número do pedido. Não envie senhas ou dados de cartão.
              </p>
              <p>
                Nosso endereço comercial é {company.address}. Veja como tratamos
                seus dados na{" "}
                <a href={documents.privacy.path}>Política de Privacidade</a>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
