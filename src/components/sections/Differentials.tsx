
import {
  BookOpen,
  Syringe,
  Cpu,
  BriefcaseBusiness,
  CheckCircle2,
} from 'lucide-react';

const differentials = [
  {
    icon: BookOpen,
    title: 'Formação em Estética Avançada',
    description:
      'Uma formação que integra fundamentos de anatomia, avaliação facial e corporal, farmacologia, cosmetologia e planejamento de procedimentos estéticos.',
    highlight: 'Conhecimento científico aplicado',
  },
  {
    icon: Syringe,
    title: 'Procedimentos Faciais e Corporais',
    description:
      'Aprofundamento em toxina botulínica, preenchimentos facial e labial, bioestimuladores de colágeno, fios de sustentação e harmonização corporal.',
    highlight: 'Diversidade de técnicas e procedimentos',
  },
  {
    icon: Cpu,
    title: 'Tecnologias e Recursos Estéticos',
    description:
      'Conteúdos sobre ultrassom micro e macrofocado, fototerapia, laser, luz intensa pulsada, radiofrequência, criolipólise e outras tecnologias.',
    highlight: 'Atualização em tecnologias estéticas',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Prática Clínica e Gestão',
    description:
      'A matriz curricular contempla prática clínica e conhecimentos de marketing e gestão de clínicas, ampliando a visão sobre a atuação profissional.',
    highlight: 'Desenvolvimento técnico e profissional',
  },
];

function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative overflow-hidden bg-integrado-deep text-white py-20 lg:py-24"
    >
      {/* Iluminação ambiente */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-integrado-vibrant/20 blur-3xl pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-integrado-lilac-intense/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        {/* Título */}
        <div className="max-w-3xl mx-auto text-center mb-14 reveal-on-scroll">

          <span className="text-integrado-lilac-light text-xs font-bold uppercase tracking-widest">
            Por que escolher esta formação?
          </span>

          <h2 className="text-3xl lg:text-4xl font-bold mt-4 mb-5">
            Conhecimento e técnicas para ampliar sua atuação em estética
          </h2>

          <p className="text-white/75 text-lg leading-relaxed">
            Uma matriz curricular que reúne fundamentos científicos,
            procedimentos estéticos, tecnologias e conhecimentos
            aplicados à prática profissional.
          </p>

        </div>

        {/* Quatro diferenciais padronizados */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">

          {differentials.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="card-hover reveal-on-scroll h-full min-h-[350px] flex flex-col justify-between gap-6 p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 hover:border-integrado-lilac-light/50 hover:bg-white/[0.14] transition-all duration-300"
              >

                <div className="space-y-4">

                  <div className="w-14 h-14 rounded-2xl bg-integrado-vibrant/50 border border-white/15 flex items-center justify-center text-integrado-lilac-light">
                    <Icon size={28} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-lg font-bold leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm text-white/75 leading-relaxed">
                    {item.description}
                  </p>

                </div>

                <div className="flex items-start gap-2 text-integrado-lilac-light text-sm font-semibold">
                  <CheckCircle2 size={17} className="shrink-0 mt-0.5" />
                  <span>{item.highlight}</span>
                </div>

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Differentials;
  