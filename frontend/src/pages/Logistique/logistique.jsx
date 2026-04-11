import React, { useState } from 'react';
import DashboardLogistique from './DashboardLogistique';
import BesoinLog from './besoin_log';
import DecisionLog from './decision_log';
import ListeCam from './liste_cam';
import TutorielLog from './TutorielLog';
import TutorielLogistiqueModal from './TutorielLogistiqueModal';

const Logistique = () => {
    const [refreshKey, setRefreshKey] = useState(0);
    const [isTutorielOpen, setIsTutorielOpen] = useState(false);

    const handleRefresh = () => setRefreshKey(prev => prev + 1);

    return (
        <div className="min-h-full bg-gray-50 flex flex-col overflow-x-hidden">
            <div className="flex-grow p-0 sm:p-2 lg:p-4">
                <div className="max-w-[1500px] mx-auto space-y-8">
                    {/* Dashboard Logistique Dynamique */}
                    <DashboardLogistique refreshTrigger={refreshKey} />

                    {/* Top Section - Besoin Logistique (Full Width) */}
                    <BesoinLog />

                    {/* Middle Section - Decisions Logistique */}
                    <DecisionLog />

                    {/* Bottom Section - Flotte de Camions */}
                    <ListeCam onRefresh={handleRefresh} />
                </div>
            </div>

            {/* Footer Tutorial Button */}
            <div 
                className="max-w-[1500px] mx-auto w-full px-4 sm:px-6 lg:px-8 pb-4"
                onClick={() => setIsTutorielOpen(true)}
            >
                <TutorielLog />
            </div>

            <TutorielLogistiqueModal 
                isOpen={isTutorielOpen}
                onClose={() => setIsTutorielOpen(false)}
            />
        </div>
    );
};

export default Logistique;
