import React, { useState } from 'react';
import DashboardAchat from './DashboardAchat';
import BesoinAchat from './besoin_achat';
import DecisionAchat from './decision_achat';
import Assurance from './assurance';
import TutorielAchat from './TutorielAchat';
import TutorielAchatModal from './TutorielAchatModal';

const Achat = () => {
    const [isTutorielOpen, setIsTutorielOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <div className="flex-grow p-0 sm:p-2 lg:p-4">
                <div className="max-w-[1500px] mx-auto space-y-8">
                    {/* Grand Dashboard Intégré en haut */}
                    <DashboardAchat />

                    {/* Top Section - Besoin Achat (Full Width) */}
                    <BesoinAchat />

                    {/* Middle Section - Grid Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-8">
                        {/* Left Side - Decisions Achat */}
                        <div className="order-2 lg:order-1 h-full">
                            <DecisionAchat />
                        </div>

                        {/* Right Side - Assurance et Logiciels */}
                        <div className="order-3 lg:order-2 h-full">
                            <Assurance />
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Tutorial Button */}
            <div 
                className="max-w-[1500px] mx-auto w-full px-4 sm:px-6 lg:px-8 mt-auto pb-8"
                onClick={() => setIsTutorielOpen(true)}
            >
                <TutorielAchat />
            </div>

            <TutorielAchatModal 
                isOpen={isTutorielOpen} 
                onClose={() => setIsTutorielOpen(false)} 
            />
        </div>
    );
};

export default Achat;
