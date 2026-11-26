import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const questions = [
  {
    question: 'O curso é reconhecido pelo MEC?',
    answer:
      'O Centro Universitário Integrado possui Conceito Institucional 5 no MEC. A pós-graduação é uma formação lato sensu, cuja oferta e certificação devem observar a regulamentação educacional vigente. Consulte a instituição para confirmar os dados específicos desta turma.',
  },
  {
    question: 'O curso me habilita perante o meu conselho de classe?',
    answer:
      'A formação oferece conteúdos teóricos e práticos relacionados à estética avançada. A habilitação profissional depende da graduação de origem, das normas vigentes e das exigências do respectivo conselho de classe. A conclusão da pós-graduação não garante, isoladamente, autorização para realizar todos os procedimentos.',
  },
  {
    question: 'Como funcionam os dias e horários das aulas práticas?',
    answer:
      'O protótipo prevê encontros presenciais mensais concentrados, às sextas-feiras e aos sábados, com possibilidade de atividades aos domingos pela manhã, conforme cronograma. Os dias e horários definitivos devem ser confirmados pela coordenação.',
  },
  {
    question: 'Os pacientes para as aulas práticas são fornecidos pela instituição?',
    answer:
      'O protótipo prevê triagem e cadastro de pacientes-modelo por meio do ambulatório-escola, de acordo com os procedimentos de cada módulo. A disponibilidade de pacientes e as condições de atendimento devem ser confirmadas pela instituição.',
  },
  {
    question: 'Quais são as formas de pagamento e opções de bolsa?',
    answer:
      'As condições de pagamento, parcelamento e disponibilidade de bolsas devem ser consultadas com a equipe comercial. Entre em contato para conhecer as condições vigentes para esta turma.',
  },
];

interface FAQProps {
  onOpenInscricao: () => void;
}

function FAQ({ onOpenInscricao }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="w-full py-20 lg:py-24 bg-integrado-lavender/40"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-12 space-y-12">

        <div className="text-center space-y-4 reveal-on-scroll">
          <span className="text-integrado-vibrant text-xs font-bold uppercase tracking-widest">
            Esclareça suas dúvidas
          </span>

          <h2 className="text-3xl lg:text-4xl text-integrado-dark font-bold">
            Perguntas Frequentes
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            Confira as principais informações sobre a formação,
            a prática clínica e as condições do curso.
          </p>
        </div>

        <div className="space-y-4">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <article
                key={item.question}
                className="reveal-on-scroll bg-white rounded-2xl border border-integrado-lilac-light/60 shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  className="w-full p-5 lg:p-6 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-bold text-integrado-dark">
                    {item.question}
                  </span>

                  <ChevronDown
                    size={22}
                    className={`shrink-0 text-integrado-vibrant transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? 'grid-rows-[1fr]'
                      : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 lg:px-6 pb-6 text-sm text-gray-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="text-center reveal-on-scroll">
          <p className="text-sm text-gray-600 mb-4">
            Ainda tem dúvidas sobre a especialização?
          </p>

          {/* Abre o modal de inscrição */}
          <button
            type="button"
            onClick={onOpenInscricao}
            className="inline-flex shimmer-button bg-integrado-primary text-white font-bold px-6 py-3 rounded-lg hover:bg-integrado-vibrant transition cursor-pointer"
          >
            Fale com nossa equipe
          </button>
        </div>

      </div>
    </section>
  );
}

export default FAQ;