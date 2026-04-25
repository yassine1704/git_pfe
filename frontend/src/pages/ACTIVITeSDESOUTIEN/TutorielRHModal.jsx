import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const TutorielRHModal = ({ isOpen, onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!isOpen) return null;

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % 3);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + 3) % 3);

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4" onClick={onClose}>
      <div 
        className="relative w-full max-w-[1000px] max-h-[95vh] overflow-hidden rounded-[20px] shadow-2xl bg-white flex flex-col animate-in fade-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header top bar */}
        <div className="w-full h-16 sm:h-20 bg-[#167ABC] flex items-center justify-center relative flex-shrink-0">
          <div className="flex items-center gap-2 sm:gap-3.5">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 sm:w-6 sm:h-6">
              <path fillRule="evenodd" clipRule="evenodd" d="M8.12673 3.56055C7.76931 3.24284 7.23069 3.24284 6.87327 3.56055C5.98775 4.34768 4.67284 4.38188 3.75 3.66317V20.337C4.67284 19.6183 5.98775 19.6525 6.87327 20.4396C7.23069 20.7573 7.76931 20.7573 8.12673 20.4396C9.05248 19.6167 10.4475 19.6167 11.3733 20.4396C11.7307 20.7573 12.2693 20.7573 12.6267 20.4396C13.5525 19.6167 14.9475 19.6167 15.8733 20.4396C16.2307 20.7573 16.7693 20.7573 17.1267 20.4396C18.0122 19.6525 19.3272 19.6183 20.25 20.337V3.66317C19.3272 4.38188 18.0122 4.38188 17.1267 3.56055C16.7693 3.24284 16.2307 3.24284 15.8733 3.56055C14.9475 4.38344 13.5525 4.38344 12.6267 3.56055C12.2693 3.24284 11.7307 3.24284 11.3733 3.56055C10.4475 4.38344 9.05248 4.38344 8.12673 3.56055ZM5.87673 2.43943C6.80248 1.61654 8.19752 1.61654 9.12327 2.43943C9.48069 2.75714 10.0193 2.75714 10.3767 2.43943C11.3025 1.61654 12.6975 1.61654 13.6233 2.43943C13.9807 2.75714 14.5193 2.75714 14.8767 2.43943C15.8025 1.61654 17.1975 1.61654 18.1233 2.43943C18.4807 2.75714 19.0193 2.75714 19.3767 2.43943C20.2963 1.62202 21.75 2.27482 21.75 3.50519V20.495C21.75 21.7253 20.2963 22.3781 19.3767 21.5607C19.0193 21.243 18.4807 21.243 18.1233 21.5607C17.1975 22.3836 15.8025 22.3836 14.8767 21.5607C14.5193 21.243 13.9807 21.243 13.6233 21.5607C12.6975 22.3836 11.3025 22.3836 10.3767 21.5607C10.0193 21.243 9.48069 21.243 9.12327 21.5607C8.19752 22.3836 6.80248 22.3836 5.87673 21.5607C5.51931 21.243 4.98069 21.243 4.62327 21.5607C3.70369 22.3781 2.25 21.7253 2.25 20.495V3.50519C2.25 2.27482 3.70369 1.62202 4.62327 2.43943C4.98069 2.75714 5.51931 2.75714 5.87673 2.43943ZM6.75 8.50017C6.75 8.08595 7.08579 7.75017 7.5 7.75017H16.5C16.9142 7.75017 17.25 8.08595 17.25 8.50017C17.25 8.91438 16.9142 9.25017 16.5 9.25017H7.5C7.08579 9.25017 6.75 8.91438 6.75 8.50017ZM6.75 12.0002C6.75 11.586 7.08579 11.2502 7.5 11.2502H16.5C16.9142 11.2502 17.25 11.586 17.25 12.0002C17.25 12.4144 16.9142 12.7502 16.5 12.7502H7.5C7.08579 12.7502 6.75 12.4144 6.75 12.0002ZM6.75 15.5002C6.75 15.086 7.08579 14.7502 7.5 14.7502H16.5C16.9142 14.7502 17.25 15.086 17.25 15.5002C17.25 15.9144 16.9142 16.2502 16.5 16.2502H7.5C7.08579 16.2502 6.75 15.9144 6.75 15.5002Z" fill="white" />
            </svg>
            <div className="text-white text-lg sm:text-xl font-bold font-['Inter'] uppercase">Tutoriel Ressources Humaines</div>
          </div>
          <div className="absolute right-4 sm:right-6 cursor-pointer hover:bg-white/20 p-1.5 rounded-full transition-colors" onClick={onClose}>
            <X className="text-white w-6 h-6" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-8 md:p-12 relative min-h-0 custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {currentSlide === 0 && (
              <>
                <div className="bg-white rounded-2xl shadow-lg border border-zinc-200 p-6 sm:p-8 md:p-10 h-full">
                  <div className="text-yellow-500 text-lg sm:text-xl font-bold uppercase mb-3">DÉPARTEMENT RH</div>
                  <h2 className="text-[#1A73E8] text-2xl sm:text-3xl font-extrabold mb-6 leading-tight uppercase">1. Comportement des ouvriers</h2>
                  <p className="text-gray-700 text-base sm:text-lg font-medium leading-relaxed">
                    Vos ouvriers sont la force motrice de votre usine. Leur satisfaction dépend du salaire et de l'investissement formation.<br/><br/>
                    Ils n'accepteront pas d'être payés en dessous du SMIG (<span className="text-[#1A73E8] font-bold">529 BA</span>) ou de la moyenne du marché. Un taux de satisfaction minimal de <span className="text-[#1A73E8] font-bold">50%</span> est requis pour maintenir l'activité.
                  </p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg border border-zinc-200 p-6 sm:p-8 md:p-10 h-full">
                  <h2 className="text-[#1A73E8] text-xl sm:text-2xl font-bold mb-6 uppercase">Indicateurs de Suivi RH :</h2>
                  <div className="space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed">
                    <div className="flex flex-col gap-2">
                      <span className="text-yellow-500 font-bold text-lg">• Taux de satisfaction :</span>
                      <p>Doit être au-dessus de <span className="text-[#1A73E8] font-bold">50%</span>. En dessous, les ouvriers quittent l'entreprise ou s'abstiennent de produire.</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="text-yellow-500 font-bold text-lg">• Niveau de compétences :</span>
                      <p>Dépend de la machine utilisée. Pour une machine bas de gamme, prévoyez un budget formation minimal de <span className="text-[#1A73E8] font-bold">350 BA</span> par ouvrier.</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {currentSlide === 1 && (
              <>
                <div className="bg-white rounded-2xl shadow-lg border border-zinc-200 p-6 sm:p-8 md:p-10 h-full">
                  <h2 className="text-[#1A73E8] text-xl sm:text-2xl font-bold mb-6 uppercase">2. Comportement des commerciaux</h2>
                  <p className="text-gray-700 text-base sm:text-lg font-medium leading-relaxed">
                    Les commerciaux sont payés en salaire fixe et commission sur les ventes. La moyenne du marché est de <span className="text-yellow-500 font-bold">900 BA</span>.<br/><br/>
                    Un budget de fidélisation est essentiel pour assurer le suivi des clients et l'organisation d'événements dédiés.
                  </p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg border border-zinc-200 p-6 sm:p-8 md:p-10 h-full">
                  <h2 className="text-[#1A73E8] text-xl sm:text-2xl font-bold mb-6 uppercase">3. Comportement des comptables</h2>
                  <p className="text-gray-700 text-base sm:text-lg font-medium leading-relaxed">
                    L'apport des comptables est crucial pour l'ordre des pièces comptables, la réduction des impôts et la prévention des risques de pénalités.<br/><br/>
                    Leur expertise garantit la stabilité financière et légale de votre entreprise.
                  </p>
                </div>
              </>
            )}

            {currentSlide === 2 && (
              <>
                <div className="bg-white rounded-2xl shadow-lg border border-zinc-200 p-6 sm:p-8 md:p-10 h-full">
                  <div className="text-yellow-500 text-lg sm:text-xl font-bold uppercase mb-3 text-center">RÉSUMÉ RH</div>
                  <p className="text-gray-700 text-base sm:text-lg font-medium leading-relaxed text-center">
                    La gestion des Ressources Humaines est le cœur battant de votre performance industrielle et commerciale.<br/><br/>
                    En investissant dans l'humain, vous assurez la pérennité et la compétitivité de votre usine sur le marché mondial.
                  </p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg border border-zinc-200 p-6 sm:p-8 md:p-10 h-full flex items-center justify-center text-center">
                  <h2 className="text-[#1A73E8] text-2xl sm:text-3xl font-extrabold uppercase leading-tight">
                    Prenez soin de vos équipes, elles prendront soin de votre entreprise !
                  </h2>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Navigation bar */}
        <div className="p-4 sm:p-6 bg-gray-50 border-t border-gray-100 flex items-center justify-between flex-shrink-0">
          <button 
            onClick={prevSlide}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 font-bold text-sm hover:bg-gray-50 transition-all shadow-sm active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
            Précédent
          </button>
          
          {/* Progress dots */}
          <div className="flex gap-2">
            {[0, 1, 2].map(i => (
              <div key={i} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentSlide === i ? 'bg-[#167ABC] w-6' : 'bg-gray-300'}`} />
            ))}
          </div>

          <button 
            onClick={nextSlide}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#167ABC] text-white font-bold text-sm hover:bg-[#1369a3] transition-all shadow-sm active:scale-95"
          >
            Suivant
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TutorielRHModal;
