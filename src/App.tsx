import { useState } from 'react';

import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

import Hero from './components/sections/Hero';
import CoursePresentation from './components/sections/CoursePresentation';
import Differentials from './components/sections/Differentials';
import Competencies from './components/sections/Competencies';
import Curriculum from './components/sections/Curriculum';
import TargetAudience from './components/sections/TargetAudience';
import FAQ from './components/sections/FAQ';
import FinalCTA from './components/sections/FinalCTA';
import CourseMetrics from './components/sections/CourseMetrics';
import InscricaoModal from './components/forms/InscricaoModal';

import useScrollReveal from './hooks/useScrollReveal';

function App() {
    useScrollReveal();

    const [isInscricaoOpen, setIsInscricaoOpen] = useState(false);

    const openInscricao = () => {
        setIsInscricaoOpen(true);
    };

    const closeInscricao = () => {
        setIsInscricaoOpen(false);
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">

            <Header onOpenInscricao={openInscricao} />

            <main className="flex-grow">

                <Hero />

                <CourseMetrics />

                <CoursePresentation onOpenInscricao={openInscricao} />


                <Differentials />

                <Competencies />

               <Curriculum onOpenInscricao={openInscricao} />

                <TargetAudience />

                <FAQ onOpenInscricao={openInscricao} />

                <FinalCTA onOpenInscricao={openInscricao} />

            </main>

            <Footer onOpenInscricao={openInscricao} />

            {isInscricaoOpen && (
    <InscricaoModal onClose={closeInscricao} />
)}

        </div>
    );
}

export default App;