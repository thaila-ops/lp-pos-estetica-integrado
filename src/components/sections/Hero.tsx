
import LeadForm from '../forms/LeadForm';
import backgroundHero from '../../assets/background_hero.png';


function Hero() {
    return (
    
<section className="ambient-pulse relative isolate overflow-hidden bg-integrado-deep text-white py-16 lg:py-24">

    
    <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
            backgroundImage: `url(${backgroundHero})`,
        }}
    />

   
    <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
            background: `
                linear-gradient(
                    90deg,
                    rgba(34, 10, 68, 0.68) 0%,
                    rgba(34, 10, 68, 0.52) 28%,
                    rgba(34, 10, 68, 0.28) 52%,
                    rgba(34, 10, 68, 0.08) 75%,
                    rgba(34, 10, 68, 0.00) 100%
                )
            `,
            backdropFilter: 'blur(3px)',
            WebkitBackdropFilter: 'blur(3px)',
        }}
    />

    
    <div
        className="absolute inset-y-0 left-0 z-0 w-[65%] pointer-events-none"
        style={{
            background: 'rgba(48, 12, 91, 0.18)',
            filter: 'blur(35px)',
            maskImage: 'linear-gradient(to right, black 0%, black 35%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, black 0%, black 35%, transparent 100%)',
        }}
    />

    <div className="absolute -top-32 -left-32 z-0 w-96 h-96 rounded-full bg-integrado-vibrant/15 blur-3xl pointer-events-none animate-orb-1" />

    <div className="absolute bottom-0 left-1/3 z-0 w-80 h-80 rounded-full bg-integrado-primary/10 blur-3xl pointer-events-none animate-orb-2" />
  
            <div className="absolute bottom-0 right-1/4 z-0 w-80 h-80 rounded-full bg-integrado-primary/40 blur-3xl pointer-events-none animate-orb-1" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

                    {/* Conteúdo principal */}
                    <div className="lg:col-span-7 space-y-6 reveal-on-scroll">

                        <span className="inline-flex bg-integrado-vibrant px-4 py-2 rounded-full text-xs font-bold tracking-wider">
                            PÓS-GRADUAÇÃO LATO SENSU
                        </span>

                        <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight">
                            Estética:
                            <span className="text-integrado-lilac-intense">
                                {' '}Procedimentos Injetáveis
                            </span>
                        </h1>

                        <p className="text-lg text-white/80 leading-relaxed max-w-2xl">
                            Amplie suas possibilidades de atuação na área da estética
                            com uma formação voltada ao desenvolvimento de conhecimentos
                            e habilidades em procedimentos faciais e corporais.
                            Aprofunde sua prática, conheça diferentes técnicas e
                            prepare-se para novos desafios profissionais.
                        </p>

                        {/* Indicadores */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                            <div className="bg-white/10 border border-white/20 rounded-xl p-4">
                                <p className="font-semibold text-sm">390 horas</p>
                                <p className="text-xs text-white/60 mt-1">Carga horária</p>
                            </div>

                            <div className="bg-white/10 border border-white/20 rounded-xl p-4">
                                <p className="font-semibold text-sm">29 disciplinas</p>
                                <p className="text-xs text-white/60 mt-1">Formação especializada</p>
                            </div>

                            <div className="bg-white/10 border border-white/20 rounded-xl p-4">
                                <p className="font-semibold text-sm">Teoria e prática</p>
                                <p className="text-xs text-white/60 mt-1">Aprendizagem aplicada</p>
                            </div>
                        </div>

                        {/* Chamada para inscrição */}
                        <p className="text-sm text-white/75 leading-relaxed pt-2">
                            Dê o próximo passo na sua trajetória profissional.
                            Inscreva-se e invista no seu desenvolvimento na área da estética.
                        </p>
                    </div>

                    {/* Formulário de interesse */}
                    <div className="lg:col-span-5 reveal-on-scroll">
                        <LeadForm />
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Hero;
