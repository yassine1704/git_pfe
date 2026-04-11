import React from 'react';

function CalendrierEvenement() {
  const data = [
    { trimestre: 'Trimestre 1', evenement: '————' },
    { trimestre: 'Trimestre 2', evenement: 'impot' },
    { trimestre: 'Trimestre 3', evenement: '————' },
    { trimestre: 'Trimestre 4', evenement: '————' },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex flex-col items-center">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 flex items-center justify-between border-b border-gray-100">
          <h1 className="text-2xl font-bold text-gray-800">Calendrier d’évenement</h1>
          <button className="text-gray-400 hover:text-gray-600">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Table */}
        <div className="p-6">
          <div className="bg-[#D1E4F2] rounded-xl overflow-hidden">
            <div className="grid grid-cols-2 px-6 py-4 text-[#1E3A5F] font-bold text-lg">
              <div>Trimestres</div>
              <div>Evenements</div>
            </div>
          </div>

          <div className="divide-y divide-gray-100 mt-2">
            {data.map((item, index) => (
              <div key={index} className="grid grid-cols-2 px-6 py-5 items-center">
                <div className="text-[#9B924B] font-bold text-lg">{item.trimestre}</div>
                <div className="text-gray-500 font-medium text-lg">{item.evenement}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer info/decoration */}
        <div className="bg-gray-50 p-6 flex justify-end">
            <div className="w-1/2 h-1 bg-[#1E88E5] rounded-full opacity-20"></div>
        </div>
      </div>
    </div>
  );
}

export default CalendrierEvenement;
