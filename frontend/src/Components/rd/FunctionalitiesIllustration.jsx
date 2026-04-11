import React from 'react';

const FunctionalitiesIllustration = () => {
    return (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl">
            <svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="15" y="30" width="130" height="100" rx="10" fill="#F0F7FF" stroke="#167ABC" strokeWidth="2"/>
                <rect x="25" y="45" width="50" height="35" rx="6" fill="#167ABC" opacity="0.15"/>
                <rect x="85" y="45" width="50" height="35" rx="6" fill="#167ABC" opacity="0.15"/>
                <rect x="25" y="90" width="110" height="30" rx="6" fill="#167ABC" opacity="0.1"/>
                <circle cx="55" cy="62" r="10" fill="#167ABC" opacity="0.7"/>
                <circle cx="110" cy="62" r="10" fill="#167ABC" opacity="0.4"/>
                <path d="M50 62 L54 66 L62 57" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <rect x="35" y="97" width="90" height="6" rx="3" fill="#167ABC" opacity="0.3"/>
                <rect x="45" y="108" width="70" height="4" rx="2" fill="#167ABC" opacity="0.2"/>
            </svg>
        </div>
    );
};

export default FunctionalitiesIllustration;
