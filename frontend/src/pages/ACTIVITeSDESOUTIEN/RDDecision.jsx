import React, { useState } from 'react';
import DashboardRD from './DashboardRD';
import RecruitmentPlanning from '../../Components/rd/RecruitmentPlanning';
import RDDecisions from '../../Components/rd/RDDecisions';
import PartnershipList from '../../Components/rd/PartnershipList';
import TutorielRD from './TutorielRD';
import TutorielRDModal from './TutorielRDModal';

const RDDecision = () => {
    const [isTutorielOpen, setIsTutorielOpen] = useState(false);

    return (
        <div className="min-h-full bg-gray-50 flex flex-col overflow-x-hidden">
            <div className="flex-grow p-0 sm:p-2 lg:p-4">
                <div className="max-w-[1500px] mx-auto space-y-8">
                    {/* Top Section - Dashboard R&D Dynamique */}
                    <DashboardRD />

                    {/* Middle Section - Recrutement R&D */}
                    <div className="w-full">
                        <RecruitmentPlanning />
                    </div>

                    {/* Bottom Section - Décisions + Partenariats */}
                    <div className="flex flex-col xl:flex-row gap-8 items-stretch pb-8">
                        <div className="w-full xl:w-[60%]">
                            <RDDecisions />
                        </div>
                        <div className="w-full xl:w-[40%] flex">
                            <PartnershipList />
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Tutorial Button */}
            <div
                className="max-w-[1500px] mx-auto w-full px-4 sm:px-6 lg:px-8 pb-4"
                onClick={() => setIsTutorielOpen(true)}
            >
                <TutorielRD />
            </div>

            <TutorielRDModal
                isOpen={isTutorielOpen}
                onClose={() => setIsTutorielOpen(false)}
            />
        </div>
    );
};

export default RDDecision;
