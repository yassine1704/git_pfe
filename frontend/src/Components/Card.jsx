import React from "react";
import { useNavigate } from "react-router-dom";
import croie from "../assets/images/croie.png";
import etat from "../assets/images/etat.png";

function Card({ list, titre, icon }) {
  const navigate = useNavigate();
  
  return (
    <div className="p-6 bg-white dark:bg-[#1A1D23] shadow-md border border-gray-100 dark:border-[#2E3440] rounded-2xl w-full h-full flex flex-col">
      {/* Original Header Structure with Standard Styles */}
      <div className="flex items-center gap-3 border-b border-gray-100 dark:border-[#2E3440] pb-4 mb-4">
        {icon && <img src={icon} alt="" className="w-6 h-6 object-contain" />}
        <p className="font-bold text-gray-900 dark:text-gray-100 text-lg">
          {titre}
        </p>
      </div>

      <div className="space-y-4 flex-1">
        {list &&
          list.map((item, index) => (
            <div
              key={index}
              className="mb-4 p-5 shadow-sm border border-gray-100 dark:border-[#2E3440] rounded-xl bg-gray-50 dark:bg-[#21252D]"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  {item.name}
                </p>
                <p
                  className={`text-sm font-black px-3 py-1 rounded-full ${
                    item.percentage >= 0
                      ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                      : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                  }`}
                >
                  {item.percentage >= 0
                    ? `+${item.percentage}%`
                    : `${item.percentage}%`}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <p className="text-gray-500 dark:text-gray-400">
                    Cours:{" "}
                    <span className="font-bold text-gray-900 dark:text-white">
                      {item.cours}
                    </span>
                  </p>
                  <p className="text-gray-500 dark:text-gray-400">
                    Dividendes:{" "}
                    <span className="font-bold text-gray-900 dark:text-white">
                      {item.dividendes}
                    </span>
                  </p>
                  <button 
                    onClick={() => navigate("/CompteResultat")}
                    className="mt-3 w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-xs font-bold uppercase tracking-wider"
                  >
                    <img src={croie} alt="" className="w-4 h-4 invert brightness-0" />
                    Etats financiers
                  </button>
                </div>
                <div className="space-y-1">
                  <p className="text-gray-500 dark:text-gray-400">
                    Actions:{" "}
                    <span className="font-bold text-gray-900 dark:text-white">
                      {item.actions}
                    </span>
                  </p>
                  <p className="text-gray-500 dark:text-gray-400">
                    Valeur nette:{" "}
                    <span className="font-bold text-gray-900 dark:text-white">
                      {item.valeurNette}
                    </span>
                  </p>
                  <button
                    onClick={() => navigate("/rnCardfinanced")}
                    className="mt-3 w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-xl hover:bg-gray-900 transition-colors text-xs font-bold uppercase tracking-wider"
                  >
                    <img src={etat} alt="" className="w-4 h-4 invert brightness-0" />
                    Situation financière
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Card;
