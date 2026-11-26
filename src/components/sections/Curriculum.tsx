const subjects = [
  'Anatomia corporal',
  'Preenchimento facial e labial',
  'Toxina botulínica',
  'Peelings e microagulhamento',
];

interface CurriculumProps {
  onOpenInscricao: () => void;
}

function Curriculum({ onOpenInscricao }: CurriculumProps) {
  return (
    <section
      id="matriz-curricular"
      className="w-full py-20 lg:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-10">

        <div className="max-w-3xl mx-auto text-center reveal-on-scroll space-y-4">
          <span className="text-integrado-vibrant text-xs font-bold uppercase tracking-widest">
            Matriz curricular
          </span>

          <h2 className="text-3xl lg:text-4xl text-integrado-dark font-bold">
            Conhecimentos para ampliar sua atuação em estética
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            Uma formação que integra fundamentos científicos e técnicas
            essenciais para a atuação em procedimentos estéticos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {subjects.map((subject, index) => (
            <article
              key={subject}
              className="reveal-on-scroll card-hover flex items-center gap-4 bg-integrado-lavender/40 p-5 rounded-xl border border-integrado-lilac-light/60"
            >
              <span className="text-sm font-bold text-integrado-lilac-intense">
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3 className="text-base font-semibold text-integrado-dark">
                {subject}
              </h3>
            </article>
          ))}
        </div>

        <div className="reveal-on-scroll text-center space-y-4">
          <p className="text-gray-600">
            Quer conhecer mais sobre a formação? Para mais informações,
            fale com nossa equipe.
          </p>

          {/* Abre o modal de inscrição */}
          <button
            type="button"
            onClick={onOpenInscricao}
            className="shimmer-button inline-flex items-center justify-center bg-integrado-deep text-white font-bold px-6 py-4 rounded-lg hover:opacity-90 transition cursor-pointer"
          >
            Fale com nossa equipe
          </button>
        </div>

      </div>
    </section>
  );
}

export default Curriculum;