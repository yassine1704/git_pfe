import React, { useState } from 'react';
import DashboardQualite from './DashboardQualite';
import Besoin from './besoin';
import Decision from './decision';
import Amelioration from './amelioration';
import TutorielButton from './TutorielButton';
import TutorielQualiteModal from './TutorielQualiteModal';

const Qualite = () => {
    const [refreshKey, setRefreshKey] = useState(0);
    const [isTutorielOpen, setIsTutorielOpen] = useState(false);

    const handleRefresh = () => setRefreshKey(prev => prev + 1);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <div className="flex-grow p-0 sm:p-2 lg:p-4">
                <div className="max-w-[1500px] mx-auto space-y-6">
                
                    {/* Dashboard Principal Qualité */}
                    <DashboardQualite refreshTrigger={refreshKey} />

                    {/* Top Section - Besoin (Full Width) */}
                    <Besoin />

                    {/* Middle Section - Grid for Decision and Amelioration */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-4">
                        <Decision onRefresh={handleRefresh} />
                        <Amelioration onRefresh={handleRefresh} />
                    </div>
                </div>
            </div>

            {/* Tutorial Button at Bottom - Centered Footer Bar */}
            <div 
                className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mt-auto pb-8"
                onClick={() => setIsTutorielOpen(true)}
            >
                <TutorielButton />
            </div>

            <TutorielQualiteModal 
                isOpen={isTutorielOpen}
                onClose={() => setIsTutorielOpen(false)}
            />
        </div>
    );
};

export default Qualite;
