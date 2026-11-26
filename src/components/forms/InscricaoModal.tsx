import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import LeadForm from './LeadForm';

interface InscricaoModalProps {
    onClose: () => void;
}

function InscricaoModal({ onClose }: InscricaoModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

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

    return (
        <dialog
            ref={dialogRef}
            aria-label="Formulário de inscrição"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
            className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-lg max-h-[90dvh] overflow-y-auto rounded-3xl bg-white shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm p-0"
        >
            <div className="relative">

                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Fechar formulário"
                    className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-integrado-lavender text-integrado-primary hover:bg-integrado-lilac-light transition-colors cursor-pointer"
                >
                    <X size={20} />
                </button>

                <LeadForm />

            </div>
        </dialog>
    );
}

export default InscricaoModal;