import React, { useState } from 'react';
import tutorielImg from '../../assets/images/Img.png';

const TutorielBourseModal = ({ isOpen, onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!isOpen) return null;

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % 3);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + 3) % 3);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-8">
      <div className="relative w-full max-w-[1702px] aspect-[1702/979] max-h-full overflow-hidden rounded-[20px] shadow-2xl bg-white flex flex-col">
        <div className="w-full h-full overflow-auto relative font-['Inter']">
          <div className="min-w-[1702px] min-h-[979px] relative bg-white outline outline-1 outline-offset-[-1px] outline-zinc-300">
          
            {currentSlide === 0 && (
              <>
                <div className="h-[837px] left-[64px] top-[104px] absolute inline-flex justify-start items-center gap-5">
                  <div className="w-[777px] h-[799px] relative bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-zinc-200 overflow-hidden p-12">
                     <div className="text-yellow-600 text-2xl font-bold uppercase mb-4">LE MARCHÉ BOURSIER</div>
                     <h2 className="text-[#1A73E8] text-4xl font-extrabold mb-8 leading-tight">1. Comprendre l'Investissement</h2>
                     <p className="text-black text-2xl font-medium leading-relaxed">
                        Le module Bourse vous permet de faire fructifier votre trésorerie excédentaire en investissant dans trois types de sociétés.<br/><br/>
                        C'est un moteur de croissance externe qui complète vos activités opérationnelles. Vos bénéfices peuvent être réinvestis pour générer des dividendes réguliers.
                     </p>
                  </div>
                  <div className="w-[777px] h-[799px] relative bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-zinc-200 overflow-hidden p-12">
                     <h2 className="text-[#1A73E8] text-3xl font-bold mb-8">Les types d'actifs :</h2>
                     <div className="space-y-8 text-black text-xl leading-relaxed">
                        <div className="flex gap-4">
                           <span className="text-blue-600 font-black">•</span>
                           <p><strong className="text-blue-600">Entreprises</strong> : Stables, croissance modérée, dividendes sécurisés. Idéal pour un profil prudent.</p>
                        </div>
                        <div className="flex gap-4">
                           <span className="text-orange-600 font-black">•</span>
                           <p><strong className="text-orange-600">Fournisseurs</strong> : Liés à votre chaîne logistique. Stratégique pour influencer le secteur.</p>
                        </div>
                        <div className="flex gap-4">
                           <span className="text-purple-600 font-black">•</span>
                           <p><strong className="text-purple-600">Startups</strong> : Très volatiles. Risque élevé mais potentiel de gain explosif si la technologie perce.</p>
                        </div>
                     </div>
                  </div>
                </div>
              </>
            )}

            {currentSlide === 1 && (
              <>
                <div className="w-[1592px] h-[837px] left-[60px] top-[105px] absolute">
                  <div className="w-[777px] h-[799px] left-0 top-0 absolute bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-zinc-200 overflow-hidden p-12">
                     <h2 className="text-[#1A73E8] text-3xl font-bold mb-8 italic">2. Opérations d'Achat/Vente</h2>
                     <p className="text-black text-2xl font-medium leading-relaxed">
                        Pour chaque catégorie, vous pouvez décider de la nature de votre transaction :<br/><br/>
                        - <strong className="text-blue-600">Achat</strong> : Vous acquérez des actions au prix du marché pour espérer une plus-value ou des dividendes.<br/><br/>
                        - <strong className="text-red-600">Vente</strong> : Vous liquidez vos positions pour récupérer du cash immédiatement ou sécuriser vos profits.
                     </p>
                  </div>
                  <div className="w-[777px] h-[799px] left-[797px] top-0 absolute bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-zinc-200 overflow-hidden p-12">
                     <h2 className="text-[#1A73E8] text-3xl font-bold mb-8 italic">3. Taux de Dividendes</h2>
                     <p className="text-black text-2xl font-medium leading-relaxed">
                        C'est le pourcentage des bénéfices reversé aux actionnaires.<br/><br/>
                        Un taux élevé attire les investisseurs et booste le cours de l'action, mais réduit la capacité d'autofinancement de l'entreprise. C'est un levier de pilotage crucial pour votre attractivité boursière.
                     </p>
                  </div>
                </div>
              </>
            )}

            {currentSlide === 2 && (
              <>
                <div className="h-[837px] left-[64px] top-[104px] absolute inline-flex justify-start items-center gap-5">
                  <div className="w-[777px] h-[799px] relative bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-zinc-200 overflow-hidden p-12 flex flex-col justify-center text-center">
                     <div className="text-yellow-600 text-3xl font-black mb-8">RÉSUMÉ STRATÉGIQUE</div>
                     <p className="text-black text-3xl font-medium leading-snug px-8">
                        Ne mettez pas tous vos œufs dans le même panier !<br/><br/>
                        Utilisez l'assistant Chatbot pour analyser les tendances et surveillez le graphique de variation pour anticiper les retournements de marché.
                     </p>
                  </div>
                  <div className="w-[777px] h-[799px] relative bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-zinc-200 overflow-hidden flex items-center justify-center p-12">
                     <h2 className="text-[#1A73E8] text-4xl font-extrabold text-center leading-tight">
                        Faites grimper vos cours et devenez le leader financier du marché !
                     </h2>
                  </div>
                </div>
              </>
            )}

            {/* Addition of desired image in bottom right */}
            <div className="absolute bottom-10 right-10 z-[30]">
                <img src={tutorielImg} alt="Tutoriel Character" className="w-[300px] h-auto object-contain drop-shadow-2xl" />
            </div>

            {/* Arrows */}
            <div className="left-[1635px] top-[470px] absolute cursor-pointer hover:scale-110 transition-transform z-50 flex items-center justify-center w-12 h-12 bg-teal-50 rounded-full shadow-md" onClick={nextSlide}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="#0d9488" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="left-[15px] top-[470px] absolute cursor-pointer hover:scale-110 transition-transform z-50 flex items-center justify-center w-12 h-12 bg-teal-50 rounded-full shadow-md" onClick={prevSlide}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="#0d9488" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Header top bar */}
            <div className="w-full h-24 left-0 top-0 absolute bg-[#0d9488] rounded-tl-[20px] rounded-tr-[20px] flex items-center justify-center px-10">
              <div className="flex items-center gap-4">
                 <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                   <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                   <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                   <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                 </svg>
                 <div className="text-white text-3xl font-black uppercase tracking-tighter italic">Tutoriel Module Bourse</div>
              </div>
              <div className="absolute right-10 cursor-pointer hover:bg-white/20 p-3 rounded-full transition-all" onClick={onClose}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 6L6 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6 6L18 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorielBourseModal;
