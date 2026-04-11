import React from 'react';

const DesignIllustration = () => {
    return (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
            <svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="40" width="120" height="80" rx="8" fill="#167ABC" opacity="0.1" stroke="#167ABC" strokeWidth="2"/>
                <rect x="35" y="55" width="90" height="50" rx="6" fill="white" stroke="#167ABC" strokeWidth="1.5"/>
                <circle cx="80" cy="80" r="18" fill="#167ABC" opacity="0.8"/>
                <path d="M73 80 L78 85 L88 74" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <rect x="30" y="20" width="40" height="6" rx="3" fill="#167ABC" opacity="0.4"/>
                <rect x="90" y="20" width="40" height="6" rx="3" fill="#167ABC" opacity="0.4"/>
                <rect x="30" y="134" width="100" height="6" rx="3" fill="#167ABC" opacity="0.3"/>
            </svg>
        </div>
    );
};

export default DesignIllustration;
