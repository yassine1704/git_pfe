import React from 'react';
import Bill from '../../assets/icons/Bill.png';
import Unread from '../../assets/icons/Unread.png';

const TutorielButton = () => {
    return (
        <div className="w-full max-w-[1707px] h-20 relative bg-[#167ABC] rounded-tl-[20px] rounded-tr-[20px] shadow-[0px_-4px_10px_0px_rgba(22,122,188,0.25)] flex justify-center items-center cursor-pointer hover:opacity-90 transition-opacity mx-auto">
            <div className="inline-flex justify-center items-center gap-3.5">
                {/* Icône de gauche (Bill) */}
                <img src={Bill} alt="Bill icon" className="w-6 h-6 object-contain" />
                
                <div className="flex justify-center items-center gap-2">
                    <div className="justify-center text-[#FFFFFF] text-xl font-bold font-['Inter'] leading-6 uppercase tracking-wider">Tutoriel Qualité</div>
                </div>
                
                {/* Icône de droite (Unread) */}
                <img src={Unread} alt="Unread icon" className="w-7 h-7 object-contain" />
            </div>
        </div>
    );
};

export default TutorielButton;
