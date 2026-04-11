import React from 'react';

function EventsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const data = [
    { trimestre: 'Trimestre 1', evenement: '————' },
    { trimestre: 'Trimestre 2', evenement: 'impot' },
    { trimestre: 'Trimestre 3', evenement: '————' },
    { trimestre: 'Trimestre 4', evenement: '————' },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div 
        className="bg-white dark:bg-[#21252D] rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-8 flex items-center justify-between border-b border-gray-100 dark:border-[#2E3440]">
          <h1 className="text-2xl font-bold text-[#1E3A5F] dark:text-blue-200">Calendrier d’évenement</h1>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 dark:bg-[#272B35] text-gray-400 hover:text-gray-600 dark:hover:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 transition"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Table Content */}
        <div className="p-8">
          <div className="bg-[#DCE7F0] dark:bg-[#272B35] rounded-2xl overflow-hidden">
            <div className="grid grid-cols-2 px-8 py-5 text-[#1E3A5F] dark:text-blue-200 font-bold text-xl">
              <div>Trimestres</div>
              <div>Evenements</div>
            </div>
          </div>

          <div className="mt-4 px-2">
            {data.map((item, index) => (
              <div key={index} className="grid grid-cols-2 px-6 py-6 border-b border-gray-50 dark:border-[#2E3440] last:border-0 items-center hover:bg-gray-50/50 dark:hover:bg-[#272B35]/50 transition-colors">
                <div className="text-[#A39A54] dark:text-yellow-500/80 font-bold text-xl">{item.trimestre}</div>
                <div className="text-gray-400 dark:text-[#8B95A5] font-medium text-xl">{item.evenement}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Blue Accent Bar */}
        <div className="px-8 pb-8 pt-2">
           <div className="w-full h-1 bg-[#DCE7F0] dark:bg-[#272B35] rounded-full overflow-hidden">
              <div className="w-1/2 h-full bg-[#3B82F6] rounded-full"></div>
           </div>
        </div>
      </div>
    </div>
  );
}

export default EventsModal;
