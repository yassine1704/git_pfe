import React, { useState } from 'react';
import tutorielImg from '../../assets/images/Img.png';

const TutorielLogistiqueModal = ({ isOpen, onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!isOpen) return null;

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % 3);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + 3) % 3);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-8" onClick={onClose}>
      <div 
        className="relative w-full max-w-[1702px] aspect-[1702/979] max-h-full overflow-hidden rounded-[20px] shadow-2xl bg-white flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full h-full overflow-auto relative">
          <div className="min-w-[1702px] min-h-[979px] relative bg-white outline outline-1 outline-offset-[-1px] outline-zinc-300">
          
            {currentSlide === 0 && (
              <>
                <div className="h-[837px] left-[64px] top-[104px] absolute inline-flex justify-start items-center gap-5">
                  <div className="w-[777px] h-[799px] relative bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-zinc-300 overflow-hidden">
                    <div className="w-[568px] h-10 left-[37px] top-[48px] absolute">
                      <div className="left-[7.45px] top-[-3px] absolute justify-center text-yellow-500 text-2xl font-bold font-['Inter'] leading-8">DÉPARTEMENT LOGISTIQUE</div>
                    </div>
                    <div className="w-96 h-10 left-[37px] top-[88px] absolute">
                      <div className="left-[7.45px] top-[8px] absolute justify-center text-[#1A73E8] text-2xl font-bold font-['Inter'] leading-8">1. Gestion des Infrastructures</div>
                    </div>
                    <div className="w-[702px] h-[634px] left-[44px] top-[140px] absolute justify-center">
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10">
                        Vos entrepôts et aires de stockage sont vitaux pour la continuité de l'activité. <br/><br/>
                        Les décisions liées aux infrastructures incluent l'agrandissement ou l'achat de nouveaux espaces de stockage et locaux administratifs pour éviter des goulots d’étranglement dans votre chaîne de valeur.
                      </span>
                    </div>
                  </div>
                  <div className="w-[777px] h-[799px] relative bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-zinc-300 overflow-hidden">
                    <div className="w-[716px] h-10 left-[35px] top-[35px] absolute">
                      <div className="left-[7.45px] top-[8px] absolute justify-center text-[#1A73E8] text-2xl font-bold font-['Inter'] leading-8">Indicateurs de Suivi Infrastructures :</div>
                    </div>
                    <div className="w-[716px] h-[623px] left-[39px] top-[92px] absolute justify-center">
                      <span className="text-yellow-500 text-xl font-bold font-['Inter'] leading-10">- Le taux de saturation des dépôts :</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10"> Il est essentiel de suivre le taux de remplissage pour éviter des retards de production ou de livraison dus au manque de place brute.<br/><br/></span>
                      <span className="text-yellow-500 text-xl font-bold font-['Inter'] leading-10">- Coûts de maintenance :</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10"> Assurez-vous d'allouer un budget suffisant pour l'entretien et l'assurance de vos nouveaux locaux industriels et administratifs.</span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {currentSlide === 1 && (
              <>
                <div className="w-[1592px] h-[837px] left-[60px] top-[105px] absolute">
                  <div className="w-[777px] h-[799px] left-0 top-[19px] absolute bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-zinc-300 overflow-hidden">
                    <div className="w-[708px] h-96 left-[43px] top-[47px] absolute">
                      <div className="left-0 top-0 absolute justify-center text-[#1A73E8] text-2xl font-bold font-['Inter'] leading-8">2. Gestion des Transports</div>
                      <div className="w-[702px] h-96 left-0 top-[69px] absolute justify-center">
                        <span className="text-black text-xl font-medium font-['Inter'] leading-10">
                          Les moyens de transport (camions) sont nécessaires à l'acheminement de vos produits vers les clients et marchés cibles.<br/><br/>
                          Vous avez l'option d'Acheter des véhicules en propre ou de les Louer. Un parc de véhicules trop faible entravera votre développement commercial et occasionnera de sévères pénalités de retard.
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="w-[777px] h-[799px] left-[797px] top-[19px] absolute bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-zinc-300 overflow-hidden">
                     <div className="w-[708px] h-96 left-[43px] top-[47px] absolute">
                      <div className="left-0 top-0 absolute justify-center text-[#1A73E8] text-2xl font-bold font-['Inter'] leading-8">Points clés du Transport :</div>
                      <div className="w-[702px] h-96 left-0 top-[70px] absolute justify-center">
                         <span className="text-black text-xl font-medium font-['Inter'] leading-10">
                           Calculez finement le ratio Nombre de Chauffeurs / Nombre de Camions. Un camion sans chauffeur ne transportera aucune marchandise.<br/><br/>
                           Le poste Coût Carburant et Maintenance est influencé par la quantité de marchandises livrées.
                         </span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {currentSlide === 2 && (
              <>
                <div className="h-[837px] left-[64px] top-[104px] absolute inline-flex justify-start items-center gap-5">
                  <div className="w-[777px] h-[799px] relative bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-zinc-300 overflow-hidden">
                    <div className="w-[568px] h-7 left-[37px] top-[48px] absolute">
                      <div className="left-[7.45px] top-[-3px] absolute justify-center text-yellow-500 text-2xl font-bold font-['Inter'] leading-8">RÉSUMÉ STRATÉGIQUE</div>
                    </div>
                    <div className="w-[702px] h-[634px] left-[44px] top-[140px] absolute justify-center">
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10">
                        La Logistique est le cœur d'exécution de votre usine.<br/><br/>
                        Une stratégie optimale combine juste-à-temps (JAT) pour réduire les coûts d'entreposage sans pour autant créer une pénurie (rupture de stock). Synchronisez vos décisions logistiques avec la production et vos achats.
                      </span>
                    </div>
                  </div>
                  <div className="w-[777px] h-[799px] relative bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-zinc-300 overflow-hidden">
                     <div className="w-[702px] h-[634px] left-[44px] top-[140px] absolute justify-center flex items-center justify-center">
                        <span className="text-[#1A73E8] text-3xl font-bold font-['Inter'] text-center">Bonne chance pour l'optimisation de vos chaînes logistiques !</span>
                     </div>
                  </div>
                </div>
              </>
            )}

            {/* Addition of desired image in bottom right */}
            <div className="absolute bottom-5 right-5 z-20">
                <img src={tutorielImg} alt="Tutoriel Character" className="w-[200px] h-auto object-contain" />
            </div>

            {/* Arrows */}
            <div className="left-[1649px] top-[490px] absolute cursor-pointer hover:scale-110 transition-transform z-30" onClick={nextSlide}>
              <svg width="43" height="43" viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="43" height="43" rx="21.5" fill="#F3F0DF"/>
                <path d="M18.9917 14.3335L26.2095 22.7543L18.9917 31.1752" stroke="#746D38" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="left-[10.74px] top-[469.74px] absolute cursor-pointer hover:scale-110 transition-transform z-30" onClick={prevSlide}>
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="43.5259" y="42.9967" width="43" height="43" rx="21.5" transform="rotate(179.295 43.5259 42.9967)" fill="#F3F0DF"/>
                <path d="M24.3589 30.8981L17.038 22.5667L24.1516 14.0577" stroke="#746D38" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Header top bar */}
            <div className="w-[1702px] h-20 left-[2px] top-0 absolute bg-[#1e73be] rounded-tl-[20px] rounded-tr-[20px] flex items-center justify-center">
              <div className="flex items-center gap-3.5">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M8.12673 3.56055C7.76931 3.24284 7.23069 3.24284 6.87327 3.56055C5.98775 4.34768 4.67284 4.38188 3.75 3.66317V20.337C4.67284 19.6183 5.98775 19.6525 6.87327 20.4396C7.23069 20.7573 7.76931 20.7573 8.12673 20.4396C9.05248 19.6167 10.4475 19.6167 11.3733 20.4396C11.7307 20.7573 12.2693 20.7573 12.6267 20.4396C13.5525 19.6167 14.9475 19.6167 15.8733 20.4396C16.2307 20.7573 16.7693 20.7573 17.1267 20.4396C18.0122 19.6525 19.3272 19.6183 20.25 20.337V3.66317C19.3272 4.38188 18.0122 4.34768 17.1267 3.56055C16.7693 3.24284 16.2307 3.24284 15.8733 3.56055C14.9475 4.38344 13.5525 4.38344 12.6267 3.56055C12.2693 3.24284 11.7307 3.24284 11.3733 3.56055C10.4475 4.38344 9.05248 4.38344 8.12673 3.56055ZM5.87673 2.43943C6.80248 1.61654 8.19752 1.61654 9.12327 2.43943C9.48069 2.75714 10.0193 2.75714 10.3767 2.43943C11.3025 1.61654 12.6975 1.61654 13.6233 2.43943C13.9807 2.75714 14.5193 2.75714 14.8767 2.43943C15.8025 1.61654 17.1975 1.61654 18.1233 2.43943C18.4807 2.75714 19.0193 2.75714 19.3767 2.43943C20.2963 1.62202 21.75 2.27482 21.75 3.50519V20.495C21.75 21.7253 20.2963 22.3781 19.3767 21.5607C19.0193 21.243 18.4807 21.243 18.1233 21.5607C17.1975 22.3836 15.8025 22.3836 14.8767 21.5607C14.5193 21.243 13.9807 21.243 13.6233 21.5607C12.6975 22.3836 11.3025 22.3836 10.3767 21.5607C10.0193 21.243 9.48069 21.243 9.12327 21.5607C8.19752 22.3836 6.80248 22.3836 5.87673 21.5607C5.51931 21.243 4.98069 21.243 4.62327 21.5607C3.70369 22.3781 2.25 21.7253 2.25 20.495V3.50519C2.25 2.27482 3.70369 1.62202 4.62327 2.43943C4.98069 2.75714 5.51931 2.75714 5.87673 2.43943ZM6.75 8.50017C6.75 8.08595 7.08579 7.75017 7.5 7.75017H16.5C16.9142 7.75017 17.25 8.08595 17.25 8.50017C17.25 8.91438 16.9142 9.25017 16.5 9.25017H7.5C7.08579 9.25017 6.75 8.91438 6.75 8.50017ZM6.75 12.0002C6.75 11.586 7.08579 11.2502 7.5 11.2502H16.5C16.9142 11.2502 17.25 11.586 17.25 12.0002C17.25 12.4144 16.9142 12.7502 16.5 12.7502H7.5C7.08579 12.7502 6.75 12.4144 6.75 12.0002ZM6.75 15.5002C6.75 15.086 7.08579 14.7502 7.5 14.7502H16.5C16.9142 14.7502 17.25 15.086 17.25 15.5002C17.25 15.9144 16.9142 16.2502 16.5 16.2502H7.5C7.08579 16.2502 6.75 15.9144 6.75 15.5002Z" fill="white"/>
               </svg>
                <div className="text-white text-xl font-bold font-['Inter'] leading-6">Tutoriel Logistique</div>
              </div>
              <div className="absolute right-6 cursor-pointer hover:bg-white/20 p-2 rounded-full transition-colors" onClick={onClose}>
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.75 13.75L15 21.25L6.25 13.75" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M23.75 8.75L15 16.25L6.25 8.75" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorielLogistiqueModal;
