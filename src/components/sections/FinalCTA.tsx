interface FinalCTAProps {
  onOpenInscricao: () => void;
}

function FinalCTA({ onOpenInscricao }: FinalCTAProps) {
  return (
    <section className="ambient-pulse relative overflow-hidden bg-integrado-deep text-white py-20 lg:py-28">

      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-integrado-vibrant/20 blur-3xl pointer-events-none" />

      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-integrado-lilac-intense/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 text-center space-y-8 reveal-on-scroll">

        <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-integrado-lilac-light">
          Sua próxima etapa começa aqui
        </span>

        <h2 className="text-3xl lg:text-5xl font-extrabold leading-tight">
          Transforme sua carreira na área da estética avançada.
        </h2>

        <p className="text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
          Desenvolva seus conhecimentos, amplie suas possibilidades
          profissionais e conheça uma formação que integra ciência,
          tecnologia e prática clínica.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">

          {/* Abre o modal de inscrição */}
          <button
            type="button"
            onClick={onOpenInscricao}
            className="shimmer-button w-full sm:w-auto inline-flex items-center justify-center bg-integrado-lilac-light text-integrado-deep font-bold px-8 py-4 rounded-lg hover:opacity-90 transition cursor-pointer"
          >
            Quero saber mais sobre o curso
          </button>

          {/* Mantém a rolagem até o FAQ */}
          <a
            href="#faq"
            className="w-full sm:w-auto inline-flex items-center justify-center border border-white/30 text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition"
          >
            Consultar dúvidas frequentes
          </a>

        </div>

      </div>
    </section>
  );
}

export default FinalCTA;