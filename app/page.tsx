import Image from "next/image";
import Link from "next/link";

import { Calculadora } from "@/components/Calculadora";
import { empresa } from "@/lib/empresa";

export default function Inicio() {
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-8">
      {/* Abertura: o título de um lado, a conta do Rodagem do outro, e a faixa da estrada entre eles. */}
      <div className="grid gap-10 pt-10 pb-20 lg:grid-cols-[1fr_auto_minmax(0,30rem)] lg:items-center lg:gap-14 lg:pt-16">
        <div>
          <h1 className="largo max-w-[14ch] text-[clamp(2.5rem,6.5vw,4.75rem)] leading-[1.02] font-extrabold">
            Aplicativos para as contas do dia a dia.
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg text-cinza">
            Somos uma empresa brasileira de desenvolvimento de software. Fazemos apps que
            respondem perguntas práticas com números do seu uso real, e guardam seus dados no seu
            aparelho.
          </p>
        </div>

        <div aria-hidden className="faixa-h lg:hidden" />
        <div aria-hidden className="faixa-v hidden self-stretch lg:block" />

        <Calculadora />
      </div>

      <section id="rodagem" aria-labelledby="rodagem-titulo" className="scroll-mt-8 border-t border-linha pt-16">
        <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-14">
          <Image
            src="/rodagem-icone.png"
            alt="Ícone do Rodagem: um R branco com um mostrador e uma estrada, sobre fundo grafite"
            width={128}
            height={128}
            className="size-24 rounded-[22%] shadow-[0_12px_32px_-12px_rgba(27,35,48,0.55)] md:size-32"
          />
          <div className="max-w-[62ch]">
            <h2 id="rodagem-titulo" className="largo text-4xl font-extrabold sm:text-5xl">
              Rodagem
            </h2>
            <p className="mt-4 text-lg">
              Quanto o seu carro custa de verdade, por quilômetro, por viagem e por mês.
            </p>
            <ul className="mt-6 space-y-3 text-cinza">
              <li>Mede o consumo real do carro entre dois tanques cheios.</li>
              <li>Compara etanol e gasolina com o consumo medido, não com a regra dos 70%.</li>
              <li>Calcula o custo de uma viagem antes de você sair.</li>
              <li>Funciona sem cadastro. Os registros ficam só no seu celular.</li>
            </ul>
            <p className="mt-8 text-sm text-cinza">
              Em breve no Google Play.{" "}
              <Link className="link text-grafite" href="/rodagem/privacidade/">
                Política de Privacidade
              </Link>{" "}
              e{" "}
              <Link className="link text-grafite" href="/rodagem/termos/">
                Termos de Uso
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section id="empresa" aria-labelledby="empresa-titulo" className="mt-24 scroll-mt-8 border-t border-linha pt-16">
        <div className="grid gap-10 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-14">
          <div>
            <h2 id="empresa-titulo" className="largo text-3xl font-extrabold">
              Fale com a gente
            </h2>
            <p className="mt-4 text-cinza">
              Dúvidas sobre os apps, sobre seus dados ou propostas de trabalho: escreva para o
              e-mail ao lado.
            </p>
          </div>

          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            <Dado termo="E-mail">
              <a className="link" href={`mailto:${empresa.email}`}>
                {empresa.email}
              </a>
            </Dado>
            {empresa.telefone && empresa.telefoneLink && (
              <Dado termo="Telefone">
                <a className="link" href={`tel:${empresa.telefoneLink}`}>
                  {empresa.telefone}
                </a>
              </Dado>
            )}
            <Dado termo="Endereço">
              <address className="not-italic">
                {empresa.endereco.map((linha) => (
                  <span key={linha} className="block">
                    {linha}
                  </span>
                ))}
              </address>
            </Dado>
            <Dado termo="Razão social">
              {empresa.razaoSocial}
              <span className="block text-cinza">CNPJ {empresa.cnpj}</span>
            </Dado>
          </dl>
        </div>
      </section>
    </main>
  );
}

function Dado({ termo, children }: { termo: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-sm font-medium text-cinza">{termo}</dt>
      <dd className="mt-1 font-medium">{children}</dd>
    </div>
  );
}
