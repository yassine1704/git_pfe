import React from 'react';
import Bill from '../../assets/icons/Bill.png';
import Unread from '../../assets/icons/Unread.png';

const TutorielRD = () => {
    return (
        <div className="w-full max-w-[1707px] h-16 sm:h-20 relative bg-[#167ABC] rounded-2xl shadow-lg flex justify-center items-center cursor-pointer hover:opacity-90 transition-all active:scale-[0.99] mx-auto overflow-hidden group">
            <div className="flex items-center gap-3.5 relative z-10 px-4 text-center">
                {/* Icône de gauche (Bill) */}
                <img src={Bill} alt="Bill icon" className="w-5 h-5 sm:w-6 sm:h-6 object-contain" />
                
                <div className="text-white text-sm sm:text-lg md:text-xl font-bold font-['Inter'] leading-tight uppercase tracking-wider">
                    Tutoriel Recherche et développement
                </div>
                
                {/* Icône de droite (Unread) */}
                <img src={Unread} alt="Unread icon" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />
            </div>
        </div>
    );
};

export default TutorielRD;
