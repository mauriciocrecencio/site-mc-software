import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";

import { empresa } from "@/lib/empresa";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: empresa.razaoSocial,
    template: `%s | ${empresa.nomeCurto}`,
  },
  description:
    "Empresa de desenvolvimento de software e aplicativos móveis, responsável pelo app Rodagem.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-6 sm:px-8">
          <Link href="/" className="largo text-lg font-extrabold leading-none">
            Mauricio Crecencio
            <span className="block text-sm font-medium text-cinza">Software</span>
          </Link>
          <nav aria-label="Principal" className="flex gap-6 text-[0.95rem] font-medium">
            <Link href="/#rodagem" className="hover:underline hover:decoration-faixa hover:decoration-[3px] hover:underline-offset-4">
              Rodagem
            </Link>
            <Link href="/#empresa" className="hover:underline hover:decoration-faixa hover:decoration-[3px] hover:underline-offset-4">
              Contato
            </Link>
          </nav>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="mt-24 border-t border-linha">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-cinza sm:flex-row sm:justify-between sm:px-8">
            <div>
              <p className="font-semibold text-grafite">{empresa.razaoSocial}</p>
              <p>CNPJ {empresa.cnpj}</p>
            </div>
            <ul className="flex flex-col gap-1 sm:items-end">
              <li>
                <Link className="link text-grafite" href="/rodagem/privacidade/">
                  Política de Privacidade do Rodagem
                </Link>
              </li>
              <li>
                <Link className="link text-grafite" href="/rodagem/termos/">
                  Termos de Uso do Rodagem
                </Link>
              </li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
