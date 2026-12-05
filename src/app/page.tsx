import Image from "next/image";

// Página provisória da base do projeto. O conteúdo de verdade vem na fase de páginas (PLANO.md).
export default function Inicio() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <Image src="/marca/rr-logo-curto.png" alt="RR Automotive" width={255} height={178} className="h-16 w-auto" priority />
      <h1 className="font-titulo text-5xl tracking-wide text-rr-creme sm:text-6xl">RR Automotive</h1>
      <p className="text-lg text-texto-suave">Novo site em construção.</p>
    </main>
  );
}
