import React from "react";
import hand from "../assets/images/hand.png";

// RESTORED ORIGINAL DATA (One item)
const propositionsData = [
  {
    name: "TechCorp SA",
    actions: 500,
    prix: "€120.00",
    dividendes: "3.2%",
  }
];

function Proposition() {
  return (
    <div className="w-full p-5 lg:p-8 bg-white dark:bg-[#1A1D23] shadow-md border border-gray-100 dark:border-[#2E3440] rounded-2xl">
      {/* Original structural sequence */}
      <div className="border-b border-gray-100 dark:border-[#2E3440] text-xl flex items-center gap-3 pb-4 mb-6">
        <img src={hand} alt="" className="w-8 h-5 object-contain" />
        <p className="font-bold text-gray-900 dark:text-white uppercase tracking-tighter">Propositions d'achat des concurrents</p>
      </div>

      <div className="flex flex-wrap gap-6 mt-4">
        {propositionsData.map((item, index) => (
          <div
            key={index}
            className="border border-gray-100 dark:border-[#2E3440] p-6 rounded-xl w-full flex flex-col gap-3 bg-gray-50 dark:bg-[#21252D]"
          >
            <p className="font-bold text-gray-900 dark:text-white text-lg">{item.name}</p>
            <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <p>Actions: <span className="font-bold text-gray-900 dark:text-white">{item.actions}</span></p>
                <p>Prix: <span className="font-bold text-gray-900 dark:text-white">{item.prix}</span></p>
                <p>Dividendes: <span className="font-bold text-gray-900 dark:text-white">{item.dividendes}</span></p>
            </div>
            <div className="flex gap-4 mt-4">
              <button className="flex-1 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition font-bold uppercase tracking-wider text-xs">
                Accepter
              </button>
              <button className="flex-1 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition font-bold uppercase tracking-wider text-xs">
                Refuser
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Proposition;
