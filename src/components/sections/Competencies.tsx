
import {
  Syringe,
  Sparkles,
  Flower2,
  Pill,
  HeartPulse,
  Zap,
} from 'lucide-react';

import groupEstetica from '../../assets/GrupEstetica.png';

const competencies = [
  {
    icon: Syringe,
    title: 'Toxina e Preenchimentos',
    description: 'Toxina botulínica e preenchimentos facial e labial.',
  },
  {
    icon: Sparkles,
    title: 'Bioestimuladores e Fios',
    description: 'Bioestimuladores de colágeno e fios de sustentação.',
  },
  {
    icon: Flower2,
    title: 'Estética Corporal',
    description: 'Harmonização corporal e procedimentos estéticos.',
  },
  {
    icon: Pill,
    title: 'Cosmetologia e Nutracêuticos',
    description: 'Farmacologia, ativos cosméticos e nutracêuticos.',
  },
  {
    icon: HeartPulse,
    title: 'Segurança nos Procedimentos',
    description: 'Biossegurança e manejo de intercorrências.',
  },
  {
    icon: Zap,
    title: 'Tecnologias Estéticas',
    description: 'Laser, ultrassom, radiofrequência e fototerapia.',
  },
];

function Competencies() {
  return (
    <section
      id="competencias"
      className="w-full py-20 lg:py-24 bg-integrado-lavender/40"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Apresentação */}
        <div className="max-w-3xl mb-10 reveal-on-scroll">

          <span className="text-integrado-vibrant text-xs font-bold uppercase tracking-widest">
            Conhecimentos e técnicas
          </span>

          <h2 className="text-3xl lg:text-4xl font-bold text-integrado-dark mt-4 mb-4">
            Amplie seus conhecimentos na área da estética
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            Conheça alguns dos principais conteúdos que integram
            a formação.
          </p>

        </div>

        {/* Foto em destaque */}
        <div className="reveal-on-scroll relative mb-12 rounded-3xl overflow-hidden bg-integrado-deep shadow-lg">

          <div className="grid grid-cols-1 lg:grid-cols-5">

            <div className="lg:col-span-3">
              <img
                src={groupEstetica}
                alt="Turma de Estética reunida em laboratório"
                className="w-full h-full min-h-[260px] lg:min-h-[360px] object-cover"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-2 flex flex-col justify-center p-7 lg:p-10 text-white">

              <span className="text-integrado-lilac-light text-xs font-bold uppercase tracking-widest">
                Formação em estética
              </span>

              <h3 className="text-2xl lg:text-3xl font-bold mt-4 leading-tight">
                Conhecimento, troca de experiências e aprendizagem.
              </h3>

              <p className="text-sm text-white/75 mt-4 leading-relaxed">
                Uma formação que conecta conhecimentos científicos
                aos diferentes campos de atuação da estética.
              </p>

            </div>

          </div>
        </div>

        {/* Conteúdos da formação */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          {competencies.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="card-hover reveal-on-scroll bg-white p-6 rounded-2xl border border-integrado-lilac-light/70 shadow-sm flex items-start gap-4"
              >

                <div className="w-11 h-11 shrink-0 rounded-xl bg-integrado-lilac-light flex items-center justify-center text-integrado-primary">
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <div>
                  <h3 className="text-base font-bold text-integrado-dark">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Competencies;
