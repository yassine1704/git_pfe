import React from "react";
import { ArrowRight } from "lucide-react";
import Bill from "../../assets/icons/Bill.png";
import Unread from "../../assets/icons/Unread.png";
const RecettesDepenses = () => {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-3 sm:px-4 md:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6 flex-wrap mt-4">
          <span>Jeux</span>
          <ArrowRight size={14} className="text-gray-400 flex-shrink-0" />
          <span className="font-semibold text-gray-900">
            Recettes & Dépenses
          </span>
        </div>

        {/* Finance Card */}
        <div className="w-full bg-white rounded-xl sm:rounded-2xl shadow-md overflow-hidden">
          
          {/* Header */}
          <div className="bg-blue-100 px-3 sm:px-4 md:px-6 py-3 sm:py-4">
            <h1 className="text-sm sm:text-base md:text-lg font-semibold text-blue-900">
              📊 Recettes & Dépenses du Tour
            </h1>
          </div>

          {/* Body */}
          <div className="px-3 sm:px-4 md:px-6 py-4 sm:py-5 md:py-6 text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
            Affiche la liste des recettes et dépenses ainsi que leur évolution
            par rapport au tour précédent.
          </div>
        </div>
      </div>

      {/* Fixed footer (inside page) */}
      <div className="bg-blue-600 text-white px-3 sm:px-4 md:px-6 lg:px-8 py-2.5 sm:py-3">
        <span className="text-xs sm:text-sm md:text-base font-medium">
          📘 Tutoriel Recettes
        </span>
      </div>
    </div>
  );
};

export default RecettesDepenses;
