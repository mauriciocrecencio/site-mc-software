import type { Metadata } from "next";

import { DocumentoLegal } from "@/components/DocumentoLegal";
import { empresa } from "@/lib/empresa";

export const metadata: Metadata = { title: "Termos de Uso do Rodagem" };

/* Mesmo conteúdo de `src/screens/settings/LegalScreens.tsx` no app. */
export default function Termos() {
  return (
    <DocumentoLegal
      titulo="Termos de Uso do Rodagem"
      abertura={[
        `O Rodagem é oferecido por ${empresa.razaoSocial}, CNPJ ${empresa.cnpj}. Ao usar o app, você concorda com os termos abaixo.`,
      ]}
      secoes={[
        {
          id: "o-que-faz",
          titulo: "O que o app faz",
          paragrafos: [
            "O app organiza os dados que você mesmo informa e calcula estimativas de consumo e custos a partir deles. Os resultados dependem inteiramente da qualidade e da completude dos registros que você faz.",
          ],
        },
        {
          id: "estimativas",
          titulo: "Natureza das estimativas",
          paragrafos: [
            "Consumo, custo por quilômetro, comparações entre combustíveis e custos de viagem são estimativas, não garantias. Não nos responsabilizamos por decisões financeiras, de manutenção ou de viagem tomadas com base nesses números.",
          ],
        },
        {
          id: "dados",
          titulo: "Seus dados",
          paragrafos: [
            "Os registros ficam no seu aparelho. Fazer cópia de segurança é responsabilidade sua; não conseguimos recuperar dados perdidos por desinstalação, troca de aparelho ou defeito.",
          ],
        },
        {
          id: "publicidade",
          titulo: "Publicidade",
          paragrafos: [
            "O app é gratuito e exibe anúncios. Não nos responsabilizamos pelo conteúdo dos anúncios nem pelos produtos e serviços de terceiros anunciados.",
          ],
        },
        {
          id: "uso",
          titulo: "Uso adequado",
          paragrafos: [
            "Não utilize o app enquanto dirige. Registre seus abastecimentos com o veículo parado e em segurança.",
          ],
        },
        {
          id: "alteracoes",
          titulo: "Alterações",
          paragrafos: [
            "Podemos atualizar estes termos junto com novas versões do app. O uso continuado após uma atualização significa concordância com a versão vigente.",
          ],
        },
        {
          id: "contato",
          titulo: "Contato",
          paragrafos: [
            <a key="e" className="link text-grafite" href={`mailto:${empresa.email}`}>
              {empresa.email}
            </a>,
          ],
        },
      ]}
    />
  );
}
