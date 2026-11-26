import { useState } from 'react';
import {
  Clock3,
  BookOpen,
  Stethoscope,
  HeartHandshake,
  ArrowRight,
} from 'lucide-react';

import PacienteModeloModal from './PacienteModeloModal';

const metrics = [
  {
    icon: Clock3,
    value: '390 horas',
    label: 'Carga horária',
    description: 'Total da formação',
  },
  {
    icon: BookOpen,
    value: '29 disciplinas',
    label: 'Matriz curricular',
    description: 'Conteúdos especializados',
  },
  {
    icon: Stethoscope,
    value: '10 horas',
    label: 'Prática clínica',
    description: 'Disciplina prevista na matriz',
  },
  {
    icon: HeartHandshake,
    value: 'Paciente modelo',
    label: 'Atendimento clínico',
    description: 'Inscreva-se para participar',
    action: 'paciente-modelo',
    buttonText: 'Quero me inscrever',
  },
];

function CourseMetrics() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="relative z-20 bg-white py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">

            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <article
                  key={metric.label}
                  className="card-hover reveal-on-scroll bg-integrado-lavender/40 border border-integrado-lilac-light/60 rounded-2xl p-5 lg:p-7 text-center flex flex-col items-center"
                >
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-white flex items-center justify-center text-integrado-primary">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <p className="text-xl lg:text-2xl font-extrabold text-integrado-primary">
                    {metric.value}
                  </p>

                  <h3 className="text-sm lg:text-base font-bold text-integrado-dark mt-2">
                    {metric.label}
                  </h3>

                  <p className="text-xs lg:text-sm text-gray-600 mt-2 leading-relaxed">
                    {metric.description}
                  </p>

                  {metric.action === 'paciente-modelo' && (
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="inline-flex items-center justify-center gap-2 mt-4 text-xs lg:text-sm font-semibold text-integrado-primary hover:underline transition-all duration-300"
                    >
                      {metric.buttonText}
                      <ArrowRight size={15} />
                    </button>
                  )}
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {isModalOpen && (
        <PacienteModeloModal
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
}

export default CourseMetrics;