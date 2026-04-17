import React from 'react';
import MarketingDashboard from '../../Components/marketing/Dashboard/MarketingDashboard';

import ModuleChatbot from '../../Components/ModuleChatbot/ModuleChatbot';

const Marketing = () => {
    return (
        <div className="marketing-page-wrapper pt-16">
            <MarketingDashboard />
            <ModuleChatbot 
                moduleName="marketing" 
                title="Expert Marketing Support" 
                accentColor="#f59e0b" 
                greeting="Bonjour ! Je suis votre conseiller Marketing. Besoin d'aide pour vos campagnes ou votre budget ?" 
            />
        </div>
    );
};

export default Marketing;
