"use client";

import { useId, useState } from "react";

const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** Aceita "6,29", "6.29" e "6" — o jeito que a pessoa digitar. */
function lerNumero(texto: string): number | null {
  const n = Number(texto.trim().replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : null;
}

/**
 * A conta central do Rodagem, numa versão de bolso: preço do litro dividido
 * pelo consumo dá o custo de cada quilômetro.
 */
export function Calculadora() {
  const id = useId();
  const [preco, setPreco] = useState("6,29");
  const [consumo, setConsumo] = useState("11,5");

  const p = lerNumero(preco);
  const c = lerNumero(consumo);
  const porKm = p && c ? p / c : null;

  return (
    <section
      aria-labelledby={`${id}-titulo`}
      className="rounded-[28px] bg-superficie p-6 ring-1 ring-linha sm:p-8"
    >
      <h2 id={`${id}-titulo`} className="text-lg font-semibold">
        Quanto custa cada quilômetro?
      </h2>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <Campo
          id={`${id}-preco`}
          rotulo="Preço do litro"
          prefixo="R$"
          valor={preco}
          aoMudar={setPreco}
        />
        <Campo
          id={`${id}-consumo`}
          rotulo="Seu carro faz"
          sufixo="km/L"
          valor={consumo}
          aoMudar={setConsumo}
        />
      </div>

      <div aria-live="polite" className="mt-8">
        {porKm ? (
          <>
            <p className="largo text-[clamp(3rem,9vw,4.75rem)] font-extrabold leading-none tabular-nums">
              {reais.format(porKm)}
            </p>
            <p className="mt-2 text-cinza">
              por quilômetro. Em 1.000 km, são{" "}
              <strong className="font-semibold text-grafite tabular-nums">
                {reais.format(porKm * 1000)}
              </strong>{" "}
              de combustível.
            </p>
          </>
        ) : (
          <p className="text-cinza">Preencha o preço e o consumo com números maiores que zero.</p>
        )}
      </div>

      <p className="mt-6 border-t border-linha pt-4 text-sm text-cinza">
        O Rodagem faz essa conta com o consumo medido entre tanques cheios, não com o número do
        manual.
      </p>
    </section>
  );
}

function Campo(props: {
  id: string;
  rotulo: string;
  valor: string;
  aoMudar: (v: string) => void;
  prefixo?: string;
  sufixo?: string;
}) {
  return (
    <div>
      <label htmlFor={props.id} className="text-sm font-medium text-cinza">
        {props.rotulo}
      </label>
      <div className="mt-1.5 flex items-baseline gap-1.5 rounded-2xl bg-asfalto px-4 py-3 ring-1 ring-linha focus-within:ring-2 focus-within:ring-grafite">
        {props.prefixo && <span className="text-cinza">{props.prefixo}</span>}
        <input
          id={props.id}
          inputMode="decimal"
          autoComplete="off"
          value={props.valor}
          onChange={(e) => props.aoMudar(e.target.value)}
          className="w-full min-w-0 bg-transparent text-xl font-semibold tabular-nums outline-none"
        />
        {props.sufixo && <span className="shrink-0 text-cinza">{props.sufixo}</span>}
      </div>
    </div>
  );
}
