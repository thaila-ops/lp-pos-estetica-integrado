import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { X, HeartHandshake } from 'lucide-react';

interface PacienteModeloModalProps {
  onClose: () => void;
}

function PacienteModeloModal({
  onClose,
}: PacienteModeloModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
  });

  const [message, setMessage] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // A integração com o backend será realizada posteriormente.
    setMessage(
      'Formulário validado. O envio ainda não está disponível.'
    );
  }

  const inputClass =
    'w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-integrado-primary focus:ring-2 focus:ring-integrado-primary/20 transition-all';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="paciente-modelo-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md max-h-[90dvh] overflow-y-auto bg-white rounded-3xl shadow-2xl p-6 lg:p-8 backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="relative">

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar formulário"
          className="absolute top-0 right-0 text-gray-400 hover:text-integrado-primary transition-colors"
        >
          <X size={24} />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-integrado-lavender/60 flex items-center justify-center text-integrado-primary">
            <HeartHandshake size={32} strokeWidth={1.8} />
          </div>

          <h2
            id="paciente-modelo-title"
            className="text-2xl font-extrabold text-integrado-primary"
          >
            Seja paciente modelo
          </h2>

          <p className="text-sm text-gray-600 mt-2 leading-relaxed">
            Preencha seus dados para manifestar interesse
            em participar dos atendimentos clínicos.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label
              htmlFor="paciente-nome"
              className="block text-sm font-semibold text-integrado-dark mb-2"
            >
              Nome completo
            </label>

            <input
              id="paciente-nome"
              type="text"
              placeholder="Digite seu nome completo"
              autoComplete="name"
              value={formData.nome}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  nome: event.target.value,
                })
              }
              required
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="paciente-email"
              className="block text-sm font-semibold text-integrado-dark mb-2"
            >
              E-mail
            </label>

            <input
              id="paciente-email"
              type="email"
              placeholder="Digite seu e-mail"
              autoComplete="email"
              value={formData.email}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  email: event.target.value,
                })
              }
              required
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="paciente-telefone"
              className="block text-sm font-semibold text-integrado-dark mb-2"
            >
              WhatsApp
            </label>

            <input
              id="paciente-telefone"
              type="tel"
              placeholder="(44) 99999-9999"
              autoComplete="tel"
              value={formData.telefone}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  telefone: event.target.value,
                })
              }
              required
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-integrado-primary hover:opacity-90 text-white font-bold rounded-xl py-4 transition-all duration-300 mt-2"
          >
            Quero ser paciente modelo
          </button>

          {message && (
            <p
              role="status"
              className="text-sm text-center text-gray-600"
            >
              {message}
            </p>
          )}

          <p className="text-xs text-gray-500 text-center leading-relaxed">
            A manifestação de interesse não garante
            a seleção para o atendimento.
          </p>

        </form>
      </div>
    </dialog>
  );
}

export default PacienteModeloModal;