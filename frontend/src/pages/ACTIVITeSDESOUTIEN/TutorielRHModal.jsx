import React, { useState } from 'react';
import { X } from 'lucide-react';
import tutorielImg from '../../assets/images/Img.png';

const TutorielRHModal = ({ isOpen, onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!isOpen) return null;

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % 3);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + 3) % 3);

  // Background overlay + generic container
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-8" onClick={onClose}>
      {/* We apply a scale transform to fit within screen, using standard tailwind responsiveness or zoom */}
      <div 
        className="relative w-full max-w-[1702px] aspect-[1702/979] max-h-full overflow-hidden rounded-[20px] shadow-2xl bg-white flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* We use an overflow-auto so users on smaller screens can just scroll, or use object-fit-like scaling */}
        <div className="w-full h-full overflow-auto relative">
          <div className="min-w-[1702px] min-h-[979px] relative bg-white outline outline-1 outline-offset-[-1px] outline-zinc-300">
          
            {currentSlide === 0 && (
              <>
                <div className="h-[837px] left-[64px] top-[104px] absolute inline-flex justify-start items-center gap-5">
                  <div className="w-[777px] h-[799px] relative bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-zinc-300 overflow-hidden">
                    <div className="w-[568px] h-10 left-[37px] top-[48px] absolute">
                      <div className="left-[7.45px] top-[-3px] absolute justify-center text-yellow-500 text-2xl font-bold font-['Inter'] leading-8">DÉPARTEMENT RESSOURCES HUMAINES « RH »</div>
                    </div>
                    <div className="w-96 h-10 left-[37px] top-[88px] absolute">
                      <div className="left-[7.45px] top-[8px] absolute justify-center text-[#1A73E8] text-2xl font-bold font-['Inter'] leading-8">1. Comportement des ouvriers</div>
                    </div>
                    <div className="w-[702px] h-[634px] left-[44px] top-[140px] absolute justify-center">
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10">Vos ouvriers sont la force motrice de votre usine, ils jouent un rôle important dans votre réussite et c’est grâce à eux que votre productivité est assurée.<br/>Les ouvriers n’accepteront pas d’être payés au-dessous du salaire mensuel minimum interprofessionnel garanti (SMIG) qui est de l’ordre de </span>
                      <span className="text-[#1A73E8] text-xl font-bold font-['Inter'] leading-10">529 BA</span>
                      <span className="text-black text-xl font-semibold font-['Inter'] leading-10">.<br/></span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10">Les ouvriers n’accepteront pas d’être payés au-dessous de la moyenne des salaires distribués sur le marché.<br/>Les ouvriers quitteront votre entreprise, s’ils ne sont pas satisfaits (minimum 50%), cette satisfaction dépend du salaire et de l’investissement formation.<br/>Chaque ouvrier ne peut pas produire plus que </span>
                      <span className="text-[#1A73E8] text-xl font-bold font-['Inter'] leading-10">1 unité</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10"> additionnelle. Le taux des heures supplémentaires est de </span>
                      <span className="text-[#1A73E8] text-xl font-bold font-['Inter'] leading-10">25%</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10"> du salaire.<br/>La gestion des ressources humaines vous permettra de garantir la continuité de votre activité et la performance sur le marché.</span>
                    </div>
                  </div>
                  <div className="w-[777px] h-[799px] relative bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-zinc-300 overflow-hidden">
                    <div className="w-[716px] h-10 left-[35px] top-[35px] absolute">
                      <div className="left-[7.45px] top-[8px] absolute justify-center text-[#1A73E8] text-2xl font-bold font-['Inter'] leading-8">Les principaux indicateurs de suivi de votre gestion RH sont :</div>
                    </div>
                    <div className="w-[716px] h-[623px] left-[39px] top-[92px] absolute justify-center">
                      <span className="text-yellow-500 text-xl font-bold font-['Inter'] leading-10">-Le taux de satisfaction des ouvriers :</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10"> Il indique le niveau de satisfaction des ouvriers et il dépend du salaire et du budget formation que vous allouez, chaque tour, à votre équipe.<br/>Ainsi, le taux de satisfaction, minimum, qui garantit l’activité de vos ouvriers est de </span>
                      <span className="text-[#1A73E8] text-xl font-bold font-['Inter'] leading-10">50%</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10">. Au-dessous de </span>
                      <span className="text-[#1A73E8] text-xl font-bold font-['Inter'] leading-10">50%</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10">, vos ouvriers quittent votre entreprise ou s’abstiennent de produire.<br/></span>
                      <span className="text-yellow-500 text-xl font-bold font-['Inter'] leading-10">-Le niveau de compétences des ouvriers :</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10"> Il dépend de la gamme de machines que vous utilisez. Ainsi, au-dessous du niveau minimal de compétence requis, les ouvriers ne seront pas affectés à la machine et donc vous n’allez pas pouvoir produire. Pour découvrir le niveau de compétence minimum, pour chaque gamme de machines, il faut consulter sa fiche technique des machines.<br/>À titre indicatif, pour la machine bas de gamme, le budget minimal de formation, par ouvrier, doit se situer au-dessus de </span>
                      <span className="text-[#1A73E8] text-xl font-bold font-['Inter'] leading-10">350 BA</span>
                      <span className="text-black text-xl font-semibold font-['Inter'] leading-10">.<br/></span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {currentSlide === 1 && (
              <>
                <div className="w-[1592px] h-[837px] left-[60px] top-[105px] absolute">
                  <div className="w-[777px] h-[799px] left-0 top-[19px] absolute bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-zinc-300 overflow-hidden">
                    <div className="w-[708px] h-96 left-[43px] top-[47px] absolute">
                      <div className="left-0 top-0 absolute justify-center text-[#1A73E8] text-2xl font-bold font-['Inter'] leading-8">2. Comportement des commerciaux</div>
                      <div className="w-[702px] h-96 left-0 top-[49px] absolute justify-center">
                        <span className="text-black text-xl font-medium font-['Inter'] leading-10">Pour les commerciaux, ils sont payés en salaire fixe et commission sur les ventes (à mentionner en chiffre, sans le pourcentage).<br/>Les éléments de rémunération sont des facteurs importants pour la motivation de votre force de vente et leurs rendements.<br/>La moyenne de salaire pour les commerciaux est de </span>
                        <span className="text-yellow-500 text-xl font-bold font-['Inter'] leading-10">900 BA</span>
                        <span className="text-black text-xl font-medium font-['Inter'] leading-10"> par mois, au-dessous de ce montant, les commerciaux ne seront pas motivés.<br/>Le budget de fidélisation des clients est réservé aux commerciaux pour assurer les visites de suivi des clients et l’organisation d’événements dédiés pour ça.</span>
                      </div>
                    </div>
                    <div className="w-[708px] h-44 left-[44px] top-[483px] absolute">
                      <div className="left-0 top-0 absolute justify-center text-[#1A73E8] text-2xl font-bold font-['Inter'] leading-8">3. Comportement des comptables</div>
                      <div className="w-[702px] h-24 left-[0.55px] top-[55px] absolute justify-center text-black text-xl font-medium font-['Inter'] leading-10">
                        L’apport des comptables est aussi très important dans l’entreprise, il permet d’apporter de l’ordre à vos pièces comptables, à réduire la durée de vos impôts et à éviter les risques de pénalités.
                      </div>
                    </div>
                  </div>
                  <div className="w-[777px] h-[799px] left-[797px] top-[19px] absolute bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-zinc-300" />
                </div>
              </>
            )}

            {currentSlide === 2 && (
              <>
                <div className="h-[837px] left-[64px] top-[104px] absolute inline-flex justify-start items-center gap-5">
                  <div className="w-[777px] h-[799px] relative bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-zinc-300 overflow-hidden">
                    <div className="w-[568px] h-7 left-[37px] top-[48px] absolute">
                      <div className="left-[7.45px] top-[-3px] absolute justify-center text-yellow-500 text-2xl font-bold font-['Inter'] leading-8">DÉPARTEMENT RESSOURCES HUMAINES « RH »</div>
                    </div>
                    <div className="w-96 h-10 left-[37px] top-[88px] absolute">
                      <div className="left-[7.45px] top-[8px] absolute justify-center text-[#1A73E8] text-2xl font-bold font-['Inter'] leading-8">1. Comportement des ouvriers</div>
                    </div>
                    <div className="w-[702px] h-[634px] left-[44px] top-[140px] absolute justify-center">
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10">Vos ouvriers sont la force motrice de votre usine, ils jouent un rôle important dans votre réussite et c’est grâce à eux que votre productivité est assurée.<br/>Les ouvriers n’accepteront pas d’être payés au-dessous du salaire mensuel minimum interprofessionnel garanti (SMIG) qui est de l’ordre de </span>
                      <span className="text-[#1A73E8] text-xl font-bold font-['Inter'] leading-10">529 BA</span>
                      <span className="text-black text-xl font-semibold font-['Inter'] leading-10">.<br/></span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10">Les ouvriers n’accepteront pas d’être payés au-dessous de la moyenne des salaires distribués sur le marché.<br/>Les ouvriers quitteront votre entreprise, s’ils ne sont pas satisfaits (minimum 50%), cette satisfaction dépend du salaire et de l’investissement formation.<br/>Chaque ouvrier ne peut pas produire plus que </span>
                      <span className="text-[#1A73E8] text-xl font-bold font-['Inter'] leading-10">1 unité</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10"> additionnelle. Le taux des heures supplémentaires est de </span>
                      <span className="text-[#1A73E8] text-xl font-bold font-['Inter'] leading-10">25%</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10"> du salaire.<br/>La gestion des ressources humaines vous permettra de garantir la continuité de votre activité et la performance sur le marché.</span>
                    </div>
                    <div className="w-[731px] h-[527px] left-[26px] top-[83px] absolute rounded-[10px] border border-red-500" />
                  </div>
                  <div className="w-[777px] h-[799px] relative bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-zinc-300 overflow-hidden">
                    <div className="w-[716px] h-10 left-[35px] top-[35px] absolute">
                      <div className="left-[7.45px] top-[8px] absolute justify-center text-[#1A73E8] text-2xl font-bold font-['Inter'] leading-8">Les principaux indicateurs de suivi de votre gestion RH sont :</div>
                    </div>
                    <div className="w-[716px] h-[623px] left-[39px] top-[92px] absolute justify-center">
                      <span className="text-yellow-500 text-xl font-bold font-['Inter'] leading-10">-Le taux de satisfaction des ouvriers :</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10"> Il indique le niveau de satisfaction des ouvriers et il dépend du salaire et du budget formation que vous allouez, chaque tour, à votre équipe.<br/>Ainsi, le taux de satisfaction, minimum, qui garantit l’activité de vos ouvriers est de </span>
                      <span className="text-[#1A73E8] text-xl font-bold font-['Inter'] leading-10">50%</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10">. Au-dessous de </span>
                      <span className="text-[#1A73E8] text-xl font-bold font-['Inter'] leading-10">50%</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10">, vos ouvriers quittent votre entreprise ou s’abstiennent de produire.<br/></span>
                      <span className="text-yellow-500 text-xl font-bold font-['Inter'] leading-10">-Le niveau de compétences des ouvriers :</span>
                      <span className="text-black text-xl font-medium font-['Inter'] leading-10"> Il dépend de la gamme de machines que vous utilisez. Ainsi, au-dessous du niveau minimal de compétence requis, les ouvriers ne seront pas affectés à la machine et donc vous n’allez pas pouvoir produire. Pour découvrir le niveau de compétence minimum, pour chaque gamme de machines, il faut consulter sa fiche technique des machines.<br/>À titre indicatif, pour la machine bas de gamme, le budget minimal de formation, par ouvrier, doit se situer au-dessus de </span>
                      <span className="text-[#1A73E8] text-xl font-bold font-['Inter'] leading-10">350 BA</span>
                      <span className="text-black text-xl font-semibold font-['Inter'] leading-10">.<br/></span>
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
            <div className="w-[1702px] h-20 left-[2px] top-0 absolute bg-[#1A73E8] rounded-tl-[20px] rounded-tr-[20px] flex items-center justify-center">
              <div className="flex items-center gap-3.5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M8.12673 3.56055C7.76931 3.24284 7.23069 3.24284 6.87327 3.56055C5.98775 4.34768 4.67284 4.38188 3.75 3.66317V20.337C4.67284 19.6183 5.98775 19.6525 6.87327 20.4396C7.23069 20.7573 7.76931 20.7573 8.12673 20.4396C9.05248 19.6167 10.4475 19.6167 11.3733 20.4396C11.7307 20.7573 12.2693 20.7573 12.6267 20.4396C13.5525 19.6167 14.9475 19.6167 15.8733 20.4396C16.2307 20.7573 16.7693 20.7573 17.1267 20.4396C18.0122 19.6525 19.3272 19.6183 20.25 20.337V3.66317C19.3272 4.38188 18.0122 4.34768 17.1267 3.56055C16.7693 3.24284 16.2307 3.24284 15.8733 3.56055C14.9475 4.38344 13.5525 4.38344 12.6267 3.56055C12.2693 3.24284 11.7307 3.24284 11.3733 3.56055C10.4475 4.38344 9.05248 4.38344 8.12673 3.56055ZM5.87673 2.43943C6.80248 1.61654 8.19752 1.61654 9.12327 2.43943C9.48069 2.75714 10.0193 2.75714 10.3767 2.43943C11.3025 1.61654 12.6975 1.61654 13.6233 2.43943C13.9807 2.75714 14.5193 2.75714 14.8767 2.43943C15.8025 1.61654 17.1975 1.61654 18.1233 2.43943C18.4807 2.75714 19.0193 2.75714 19.3767 2.43943C20.2963 1.62202 21.75 2.27482 21.75 3.50519V20.495C21.75 21.7253 20.2963 22.3781 19.3767 21.5607C19.0193 21.243 18.4807 21.243 18.1233 21.5607C17.1975 22.3836 15.8025 22.3836 14.8767 21.5607C14.5193 21.243 13.9807 21.243 13.6233 21.5607C12.6975 22.3836 11.3025 22.3836 10.3767 21.5607C10.0193 21.243 9.48069 21.243 9.12327 21.5607C8.19752 22.3836 6.80248 22.3836 5.87673 21.5607C5.51931 21.243 4.98069 21.243 4.62327 21.5607C3.70369 22.3781 2.25 21.7253 2.25 20.495V3.50519C2.25 2.27482 3.70369 1.62202 4.62327 2.43943C4.98069 2.75714 5.51931 2.75714 5.87673 2.43943ZM6.75 8.50017C6.75 8.08595 7.08579 7.75017 7.5 7.75017H16.5C16.9142 7.75017 17.25 8.08595 17.25 8.50017C17.25 8.91438 16.9142 9.25017 16.5 9.25017H7.5C7.08579 9.25017 6.75 8.91438 6.75 8.50017ZM6.75 12.0002C6.75 11.586 7.08579 11.2502 7.5 11.2502H16.5C16.9142 11.2502 17.25 11.586 17.25 12.0002C17.25 12.4144 16.9142 12.7502 16.5 12.7502H7.5C7.08579 12.7502 6.75 12.4144 6.75 12.0002ZM6.75 15.5002C6.75 15.086 7.08579 14.7502 7.5 14.7502H16.5C16.9142 14.7502 17.25 15.086 17.25 15.5002C17.25 15.9144 16.9142 16.2502 16.5 16.2502H7.5C7.08579 16.2502 6.75 15.9144 6.75 15.5002Z" fill="white"/>
                </svg>
                <div className="text-white text-xl font-bold font-['Inter'] leading-6">Tutoriel human-resources</div>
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

export default TutorielRHModal;
