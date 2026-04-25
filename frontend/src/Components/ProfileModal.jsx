import React from 'react';
import { X, ChevronDown, Eye, EyeOff } from 'lucide-react';

const ProfileModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-hidden">
      {/* We use a relative scale based layout to handle this giant 1799x979 layout on most screens */}
      {/* The design from Figma is roughly 1800x1000. So we scale it down using transform/zoom or just Tailwind's scale utilities. */}
      {/* However, the best responsive approach is making it a max-width modal that scrolls if needed. */}
      {/* Because the user strictly requested the exact design provided by Figma: */}
      
      {/* Outer wrapper to implement 'click outside to close' safely */}
      <div className="absolute inset-0 z-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-[1799px] aspect-[1799/979] max-h-[95vh] overflow-auto sm:overflow-hidden bg-white rounded-[20px] shadow-2xl flex flex-col items-start gap-2.5">
        
        <div className="self-stretch w-full min-h-[979px] relative overflow-hidden bg-white">
          
          {/* Close button (added specifically for UX) */}
          <button 
             onClick={onClose}
             className="absolute top-[20px] right-[20px] z-50 p-2 bg-gray-100 hover:bg-red-100 hover:text-red-600 rounded-full transition-colors"
          >
             <X className="w-6 h-6" />
          </button>

          <div className="w-[1746px] h-12 left-[7px] top-[8px] absolute">
            <div className="left-[27px] top-6 absolute justify-center text-[#09090b] text-[32px] font-bold font-['Inter'] leading-8">Profile</div>
          </div>
          
          <div className="left-[276px] top-[145px] absolute inline-flex justify-start items-start gap-12">
            
            {/* Left Column: Avatar & Profile Form */}
            <div className="w-[594px] px-7 py-9 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-zinc-300 inline-flex flex-col justify-start items-center gap-10">
              
              {/* Profile Avatar */}
              <div className="size-44 relative">
                <img 
                  className="size-44 left-0 top-0 absolute rounded-2xl object-cover bg-slate-900" 
                  src="https://placehold.co/174x171" 
                  alt="Profile" 
                />
                
                {/* The 'T' logo avatar (from screenshot) or just the placeholder + edit icon */}
                <div className="size-8 px-3 left-[129px] top-[127px] absolute bg-neutral-50/80 hover:bg-neutral-200 cursor-pointer rounded-lg inline-flex justify-center items-center gap-2 shadow-sm transition">
                  <div className="relative">
                    <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M18.3507 19.2238H2.62157C2.26329 19.2238 1.96619 18.9267 1.96619 18.5685C1.96619 18.2102 2.26329 17.9131 2.62157 17.9131H18.3507C18.709 17.9131 19.0061 18.2102 19.0061 18.5685C19.0061 18.9267 18.709 19.2238 18.3507 19.2238Z" fill="var(--colors-base-primary)"/>
                      <path d="M14.0867 2.25293C14.7495 2.25729 15.4701 2.59732 16.2673 3.39453L16.2683 3.39648C17.087 4.20694 17.4118 4.92325 17.405 5.60449V5.61035C17.4049 6.26658 17.0801 6.97671 16.2683 7.78027L16.2654 7.7832L15.28 8.77637C13.1894 8.14998 11.5147 6.47662 10.8865 4.38672L11.8796 3.39453C12.6965 2.5777 13.4255 2.24865 14.0867 2.25293Z" stroke="var(--colors-base-primary)"/>
                      <path d="M9.08337 6.20898C9.10273 6.21305 9.12246 6.22606 9.13318 6.24902L9.13904 6.26172C9.201 6.38565 9.2643 6.50948 9.33044 6.63379L9.54041 7.00879C9.64816 7.19113 9.77554 7.39174 9.89587 7.54785C10.0385 7.76573 10.1975 7.95357 10.2836 8.05664V8.05762C10.3052 8.08542 10.343 8.13463 10.3666 8.16406C10.3804 8.18134 10.3994 8.20401 10.4203 8.22656C10.4275 8.23436 10.4392 8.24636 10.4545 8.26074C10.7495 8.61348 11.0736 8.92906 11.3656 9.17871C11.4041 9.21685 11.441 9.25239 11.474 9.28125C11.4914 9.29652 11.5107 9.31235 11.5297 9.32715C11.5319 9.32893 11.5377 9.33196 11.5443 9.33691C11.7044 9.47148 11.8884 9.61832 12.057 9.72949V9.73047C12.2489 9.86756 12.4451 9.99844 12.6527 10.1211V10.1201C12.9076 10.2711 13.1674 10.4019 13.4232 10.5254L13.433 10.5293L13.4418 10.5332C13.4485 10.5361 13.4528 10.5403 13.4564 10.5449C13.4606 10.5503 13.4645 10.5574 13.4662 10.5654C13.4679 10.5735 13.4676 10.5794 13.4672 10.5811L8.53552 15.5127L8.52869 15.5205C8.53318 15.5157 8.52936 15.5199 8.51306 15.5312C8.49756 15.542 8.47652 15.5549 8.45154 15.5674C8.39926 15.5935 8.35479 15.6066 8.33533 15.6104L4.98962 16.0811L4.97693 16.083C4.89917 16.0959 4.82212 16.1025 4.74548 16.1025C4.39262 16.1025 4.08696 15.9794 3.87537 15.7764C3.6347 15.5269 3.50318 15.1328 3.57068 14.6738V14.6709L4.04041 11.3418C4.0428 11.3282 4.05532 11.2827 4.08435 11.2246C4.09753 11.1982 4.11173 11.175 4.12439 11.1562C4.13056 11.1471 4.13587 11.1399 4.14001 11.1348C4.144 11.1298 4.14588 11.127 4.14587 11.127L9.05994 6.21387C9.06479 6.20901 9.0672 6.20816 9.06775 6.20801C9.06984 6.2075 9.07508 6.20729 9.08337 6.20898Z" stroke="var(--colors-base-primary)"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Form Inputs */}
              <div className="self-stretch flex flex-col justify-start items-start gap-4">
                
                {/* Username */}
                <div className="self-stretch w-full flex flex-col justify-start items-start">
                  <div className="self-stretch pr-3 pb-1 inline-flex justify-start items-center">
                    <div className="justify-start text-zinc-800 text-[15px] font-semibold font-['Inter'] leading-6">Username</div>
                  </div>
                  <input 
                    type="text"
                    placeholder="Username"
                    className="self-stretch h-12 w-full px-4 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium font-['Inter'] focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                  />
                </div>

                {/* Nom entreprise */}
                <div className="self-stretch w-full flex flex-col justify-start items-start">
                  <div className="self-stretch pr-3 pb-1 inline-flex justify-start items-center">
                    <div className="justify-start text-zinc-800 text-[15px] font-semibold font-['Inter'] leading-6">Nom de l'entreprise</div>
                  </div>
                  <input 
                    type="text"
                    placeholder="Nom de l'entreprise"
                    className="self-stretch h-12 w-full px-4 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium font-['Inter'] focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                  />
                </div>

                {/* Adresse email */}
                <div className="self-stretch w-full flex flex-col justify-start items-start">
                  <div className="self-stretch pr-3 pb-1 inline-flex justify-start items-center">
                    <div className="justify-start text-zinc-800 text-[15px] font-semibold font-['Inter'] leading-6">Adresse email</div>
                  </div>
                  <input 
                    type="email"
                    placeholder="Adresse email"
                    className="self-stretch h-12 w-full px-4 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium font-['Inter'] focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                  />
                </div>

                {/* Age */}
                <div className="self-stretch w-full flex flex-col justify-start items-start">
                  <div className="self-stretch pr-3 pb-1 inline-flex justify-start items-center">
                    <div className="justify-start text-zinc-800 text-[15px] font-semibold font-['Inter'] leading-6">Age</div>
                  </div>
                  <input 
                    type="number"
                    placeholder="Age"
                    className="self-stretch h-12 w-full px-4 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium font-['Inter'] focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                  />
                </div>

                {/* Genre */}
                <div className="self-stretch w-full flex flex-col justify-start items-start">
                  <div className="self-stretch pr-3 pb-1 inline-flex justify-start items-center">
                    <div className="justify-start text-zinc-800 text-[15px] font-semibold font-['Inter'] leading-6">Genre</div>
                  </div>
                  <div className="self-stretch h-12 w-full relative">
                    <select className="self-stretch h-12 w-full px-4 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium font-['Inter'] focus:outline-blue-500 transition-all appearance-none cursor-pointer bg-white">
                      <option value="homme">Homme</option>
                      <option value="femme">Femme</option>
                      <option value="autre">Autre</option>
                    </select>
                    <div className="absolute right-4 top-3.5 pointer-events-none text-zinc-400">
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </div>
                </div>
                
                {/* Button Save Main */}
                <div className="self-stretch mt-2 h-12 px-6 bg-blue-600 hover:bg-blue-700 cursor-pointer rounded-lg inline-flex justify-center items-center gap-2 transition-colors">
                  <div className="justify-center text-white text-sm font-semibold font-['Inter'] leading-5">Mettre à jour</div>
                </div>

              </div>
            </div>

            {/* Right Column: Change Password */}
            <div className="w-[603px] h-[464px] relative bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-zinc-300 overflow-hidden shadow-sm">
              <div className="w-[539px] left-[32px] top-[38px] absolute inline-flex flex-col justify-start items-start gap-4">
                
                <div className="self-stretch justify-start text-black text-2xl font-bold font-['Inter'] leading-8 mb-2">Modifier mon mot de passe</div>
                
                {/* Ancien MDP */}
                <div className="self-stretch w-full flex flex-col justify-start items-start">
                  <div className="self-stretch pr-3 pb-1 inline-flex justify-start items-center">
                    <div className="justify-start text-zinc-800 text-[15px] font-semibold font-['Inter'] leading-6">Ancien mot de passe</div>
                  </div>
                  <div className="self-stretch h-12 w-full relative">
                    <input 
                      type="password"
                      placeholder="Ancien mot de passe"
                      className="self-stretch h-12 w-full pl-4 pr-12 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium font-['Inter'] focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                    />
                    <div className="absolute right-4 top-3.5 cursor-pointer text-zinc-400 hover:text-zinc-600 transition-colors">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Nouveau MDP */}
                <div className="self-stretch w-full flex flex-col justify-start items-start">
                  <div className="self-stretch pr-3 pb-1 inline-flex justify-start items-center">
                    <div className="justify-start text-zinc-800 text-[15px] font-semibold font-['Inter'] leading-6">Nouveau mot de passe</div>
                  </div>
                  <div className="self-stretch h-12 w-full relative">
                    <input 
                      type="password"
                      placeholder="Nouveau mot de passe"
                      className="self-stretch h-12 w-full pl-4 pr-12 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium font-['Inter'] focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                    />
                    <div className="absolute right-4 top-3.5 cursor-pointer text-zinc-400 hover:text-zinc-600 transition-colors">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Confirmer MDP */}
                <div className="self-stretch w-full flex flex-col justify-start items-start">
                  <div className="self-stretch pr-3 pb-1 inline-flex justify-start items-center">
                    <div className="justify-start text-zinc-800 text-[15px] font-semibold font-['Inter'] leading-6">Confirmation du nouveau mot de passe</div>
                  </div>
                  <div className="self-stretch h-12 w-full relative">
                    <input 
                      type="password"
                      placeholder="Confirmation du nouveau mot de passe"
                      className="self-stretch h-12 w-full pl-4 pr-12 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium font-['Inter'] focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                    />
                     <div className="absolute right-4 top-3.5 cursor-pointer text-zinc-400 hover:text-zinc-600 transition-colors">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Button Save Password */}
                <div className="self-stretch mt-4 h-12 px-6 bg-blue-600 hover:bg-blue-700 cursor-pointer rounded-lg inline-flex justify-center items-center gap-2 transition-colors">
                  <div className="justify-center text-white text-sm font-semibold font-['Inter'] leading-5">Mettre à jour</div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
