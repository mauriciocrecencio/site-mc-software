import type { Metadata } from "next";

import { DocumentoLegal } from "@/components/DocumentoLegal";
import { empresa } from "@/lib/empresa";

export const metadata: Metadata = { title: "Política de Privacidade do Rodagem" };

/*
 * Mesmo conteúdo de `src/screens/settings/LegalScreens.tsx` no app. Mudou lá,
 * muda aqui: a loja confere esta página contra o que o app declara.
 */
export default function Privacidade() {
  const email = (
    <a className="link text-grafite" href={`mailto:${empresa.email}`}>
      {empresa.email}
    </a>
  );

  return (
    <DocumentoLegal
      titulo="Política de Privacidade do Rodagem"
      abertura={[
        <>
          O app Rodagem é desenvolvido e mantido por <strong>{empresa.razaoSocial}</strong>, CNPJ{" "}
          {empresa.cnpj}, controladora dos dados nos termos da Lei Geral de Proteção de Dados (Lei
          13.709/2018).
        </>,
        "O app foi feito para funcionar sem que você precise entregar dados pessoais. Não pedimos nome, e-mail, telefone nem cadastro.",
      ]}
      secoes={[
        {
          id: "dados",
          titulo: "Dados que você registra",
          paragrafos: [
            "Veículos, abastecimentos, custos e preferências ficam armazenados exclusivamente no armazenamento local do seu aparelho. Não temos servidores que recebam esses registros e não temos como acessá-los.",
          ],
        },
        {
          id: "publicidade",
          titulo: "Publicidade",
          paragrafos: [
            "O app exibe anúncios do Google AdMob para se manter gratuito. Para isso, o AdMob pode coletar identificadores do dispositivo e dados de uso conforme a política do Google. Você pode revisar ou retirar o consentimento para anúncios personalizados em Ajustes → Preferências, quando o formulário estiver disponível na sua região.",
            <>
              Veja como o Google usa esses dados em{" "}
              <a className="link text-grafite" href="https://policies.google.com/technologies/partner-sites">
                policies.google.com/technologies/partner-sites
              </a>
              .
            </>,
          ],
        },
        {
          id: "estatisticas",
          titulo: "Estatísticas de uso",
          paragrafos: [
            "Para entender quais recursos são mais úteis e onde o app pode melhorar, enviamos ao PostHog estatísticas anônimas de uso: quais telas foram abertas, quais ações foram feitas (por exemplo, “registrou um abastecimento”), modelo e sistema do aparelho, versão do app e falhas técnicas. Cada instalação recebe um código aleatório, sem ligação com seu nome, e-mail ou conta.",
            "Essas estatísticas nunca incluem o conteúdo dos seus registros: valores, litros, quilometragem, nomes de veículos, postos ou anotações continuam só no aparelho. Você pode desligar o envio a qualquer momento em Ajustes → Preferências → Estatísticas de uso.",
          ],
        },
        {
          id: "permissoes",
          titulo: "Permissões",
          paragrafos: [
            "Não usamos localização, câmera, contatos, microfone nem armazenamento externo. No iOS, o sistema pode pedir autorização de rastreamento. Recusar não limita nenhuma função do app.",
          ],
        },
        {
          id: "criancas",
          titulo: "Crianças",
          paragrafos: [
            "O app não é direcionado a menores de 13 anos e não coleta conscientemente dados dessa faixa etária.",
          ],
        },
        {
          id: "exclusao",
          titulo: "Exclusão de dados",
          paragrafos: [
            "Como tudo fica no aparelho, você apaga seus dados a qualquer momento em Ajustes → Seus dados → Apagar todos os dados, ou desinstalando o app.",
          ],
        },
        {
          id: "direitos",
          titulo: "Seus direitos",
          paragrafos: [
            <>
              A LGPD garante a você, entre outros, os direitos de confirmação, acesso, correção e
              eliminação de dados. Para exercê-los ou tirar dúvidas sobre esta política, escreva
              para {email}.
            </>,
          ],
        },
        {
          id: "mudancas",
          titulo: "Mudanças nesta política",
          paragrafos: [
            "Se passarmos a oferecer sincronização em nuvem ou qualquer recurso que envolva envio de dados, esta política será atualizada e o recurso será opcional.",
          ],
        },
      ]}
    />
  );
}
