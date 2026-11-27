import { atualizacaoDocumentosRodagem } from "@/lib/empresa";

export type Secao = { id: string; titulo: string; paragrafos: React.ReactNode[] };

/**
 * Página longa de leitura: índice fixo à esquerda no desktop (as seções são
 * uma lista de verdade), texto à direita com linha curta.
 */
export function DocumentoLegal(props: {
  titulo: string;
  abertura: React.ReactNode[];
  secoes: Secao[];
}) {
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10 sm:px-8 lg:pt-16">
      <h1 className="largo max-w-[18ch] text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[1.05] font-extrabold">
        {props.titulo}
      </h1>
      <p className="mt-4 text-cinza">Última atualização em {atualizacaoDocumentosRodagem}.</p>
      <div aria-hidden className="faixa-h mt-10 max-w-48" />

      <div className="mt-12 grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <nav aria-label="Nesta página" className="hidden lg:block">
          <ul className="sticky top-8 space-y-2 border-l-2 border-linha pl-4 text-sm">
            {props.secoes.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-cinza hover:text-grafite">
                  {s.titulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <article className="max-w-[66ch] space-y-4">
          {props.abertura.map((p, i) => (
            <p key={i} className="text-lg">
              {p}
            </p>
          ))}
          {props.secoes.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-t`} className="scroll-mt-8 pt-8">
              <h2 id={`${s.id}-t`} className="text-xl font-bold">
                {s.titulo}
              </h2>
              {s.paragrafos.map((p, i) => (
                <p key={i} className="mt-3 text-cinza">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
