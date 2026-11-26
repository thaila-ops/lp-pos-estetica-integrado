const pillars = [
  {
    number: 'EIXO 01',
    title: 'Fundamentos e Avaliação',
    description:
      'Conhecimentos de anatomia, semiologia, farmacologia, cosmetologia e planejamento de procedimentos faciais e corporais.',
    badge: 'Base científica',
  },
  {
    number: 'EIXO 02',
    title: 'Procedimentos Estéticos',
    description:
      'Estudo de técnicas como toxina botulínica, preenchimentos facial e labial, bioestimuladores de colágeno, fios de sustentação e intradermoterapia.',
    badge: 'Técnicas faciais e corporais',
  },
  {
    number: 'EIXO 03',
    title: 'Tecnologias e Segurança',
    description:
      'Conhecimentos sobre equipamentos estéticos, biossegurança, manejo de intercorrências, prática clínica e gestão de clínicas.',
    badge: 'Atuação profissional',
  },
];

interface CoursePresentationProps {
  onOpenInscricao: () => void;
}

function CoursePresentation({
  onOpenInscricao,
}: CoursePresentationProps) {
  return (
    <section id="curso" className="w-full py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div className="space-y-6 reveal-on-scroll">

            <span className="inline-block bg-integrado-lavender text-integrado-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
              Sobre a formação
            </span>

            <h2 className="text-3xl lg:text-4xl font-bold text-integrado-dark">
              Conhecimento científico e técnicas para sua atuação na estética.
            </h2>

            <p className="text-gray-600 leading-relaxed">
              A Pós-graduação em Estética: Procedimentos Injetáveis
              do Centro Universitário Integrado reúne conhecimentos
              fundamentais para a atuação de biomédicos e farmacêuticos
              na área da estética.
            </p>

            <p className="text-gray-600 leading-relaxed">
              A matriz curricular contempla procedimentos faciais e
              corporais, tecnologias estéticas, biossegurança, prática
              clínica e gestão, proporcionando uma formação abrangente
              sobre diferentes aspectos da área.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">

              {/* Mantém a rolagem até a matriz curricular */}
              <a
                href="#matriz-curricular"
                className="inline-flex items-center justify-center bg-integrado-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-integrado-vibrant transition"
              >
                Conhecer a formação
              </a>

              {/* Abre o modal de inscrição */}
              <button
                type="button"
                onClick={onOpenInscricao}
                className="inline-flex items-center justify-center bg-integrado-lavender text-integrado-primary px-6 py-3 rounded-lg font-semibold hover:bg-integrado-lilac-light transition cursor-pointer"
              >
                Quero me inscrever
              </button>

            </div>
          </div>

          <div className="relative reveal-on-scroll">

            <div className="image-zoom-container aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-integrado-lilac-light bg-integrado-deep">

              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJX7dKqQ8Hi7CENMfj0glYmjrcj8eV-XP1qW27c2nhgwHnr2BYyeu8RMA5gv-0ZduWRaoXhY_33FMD0my8z1W75KcJtQLjI2XsYKaIap-awWA14HjcDWNCBE63KbvLEZI8XwO_GaIyEvK2wFDOVPW7bGXf0f6fph60jkmiymgyqGNC19UnGPEQCPzgD8cClvcOSuUQvpq9lqUHKF4hwcFjB6n94HIMS36IG4yTpirS"
                alt="Profissional em ambiente de atendimento na área da estética"
                className="image-zoom w-full h-full object-cover"
                loading="lazy"
              />

            </div>

            <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-lg border border-integrado-lilac-light flex items-center gap-3">

              <div className="w-11 h-11 shrink-0 rounded-full bg-integrado-lavender flex items-center justify-center text-integrado-primary text-xl">
                ✓
              </div>

              <div>
                <h3 className="font-bold text-integrado-dark">
                  Formação abrangente
                </h3>

                <p className="text-xs text-gray-600 mt-1">
                  Fundamentos científicos, procedimentos e tecnologias
                  presentes na matriz curricular.
                </p>
              </div>

            </div>

          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {pillars.map((pillar) => (
            <article
              key={pillar.number}
              className="card-hover reveal-on-scroll p-6 rounded-2xl border border-integrado-lilac-light bg-integrado-lavender/40"
            >
              <span className="text-xs font-bold tracking-wider text-integrado-vibrant">
                {pillar.number}
              </span>

              <h3 className="text-xl font-bold text-integrado-dark mt-4 mb-3">
                {pillar.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed">
                {pillar.description}
              </p>

              <span className="inline-block mt-5 text-xs font-bold text-integrado-primary bg-white px-3 py-2 rounded-full">
                {pillar.badge}
              </span>
            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default CoursePresentation;