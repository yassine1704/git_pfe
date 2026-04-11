import React from 'react';

// Reusable Advice Card Component
const AdviceCard = ({ type, text }) => {
    const isSuccess = type === 'success';

    // Color mappings matching the design
    const colors = {
        bg: isSuccess ? 'bg-green-50' : 'bg-red-50',
        border: 'border-blue-50',
        iconBg: isSuccess ? 'bg-green-100' : 'bg-pink-50',
        iconMain: isSuccess ? 'text-green-800' : 'text-red-800',
        text: isSuccess ? 'text-green-800' : 'text-red-900',
    };

    return (
        <div className={`w-full p-3 sm:p-4 ${colors.bg} rounded-xl border ${colors.border} flex items-start gap-3 sm:gap-4 shadow-sm`}>
            {/* Icon Section */}
            <div className={`w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0 ${colors.iconBg} rounded-full flex items-center justify-center`}>
                {isSuccess ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={colors.iconMain}>
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={colors.iconMain}>
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                )}
            </div>

            {/* Text Section */}
            <div className={`flex-1 text-[11px] sm:text-xs font-medium font-['Inter'] leading-tight sm:leading-5 ${colors.text}`}>
                {text}
            </div>
        </div>
    );
};

const ExpertAdvice = () => {
    const adviceData = [
        { type: 'success', text: "Félicitation ! Votre engagement et votre sens du leadership ont permis à votre équipe de s'épanouir et d'atteindre des résultats remarquables. Continuez sur cette lancée !" },
        { type: 'success', text: "Félicitation ! Votre engagement et votre sens du leadership ont permis à votre équipe de s'épanouir et d'atteindre des résultats remarquables. Continuez sur cette lancée !" },
        { type: 'success', text: "Félicitation ! Votre engagement et votre sens du leadership ont permis à votre équipe de s'épanouir et d'atteindre des résultats remarquables. Continuez sur cette lancée !" },
        { type: 'warning', text: "Attention ! vous n'êtes pas entrain d’optimiser la gestion de votre parc machines. Pensez à vendre les machines excédentaires ou à augmenter votre production." },
        { type: 'warning', text: "Attention ! vous n'êtes pas entrain d’optimiser la gestion de votre parc machines. Pensez à vendre les machines excédentaires ou à augmenter votre production." },
    ];

    return (
        <div className="w-full h-full bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-gray-300 overflow-hidden flex flex-col pt-4 sm:pt-6 md:pt-8 relative">

            {/* Header */}
            <div className="px-4 sm:px-6 md:px-8 mb-4 sm:mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-black font-['Inter']">Conseils de l'expert</h2>
            </div>

            {/* Scrollable Content Area - constrained height or flex-grow */}
            <div className="px-4 sm:px-6 md:px-8 pb-32 sm:pb-40 md:pb-48 flex flex-col gap-3 sm:gap-4 overflow-y-auto no-scrollbar flex-1 relative z-10">
                {adviceData.map((advice, index) => (
                    <AdviceCard key={index} type={advice.type} text={advice.text} />
                ))}
            </div>

            {/* Illustration at Bottom - Absolute positioned to stick to bottom */}
            <div className="absolute bottom-0 w-full flex justify-center items-end pointer-events-none z-0">
                <img
                    src="/expert-illustration.png"
                    alt="Expert Advice Illustration"
                    className="w-full h-auto object-cover max-h-[250px]"
                />
            </div>
        </div>
    );
};

export default ExpertAdvice;
