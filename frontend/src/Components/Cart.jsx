import React, { useState } from "react";
import { toast } from "react-toastify";

function Cart({ titre, categoryKey, confirmation, type, bg, placeholders }) {
  const [nbActions, setNbActions] = useState("");
  const [prix, setPrix] = useState("");
  const [taux, setTaux] = useState("");
  const [loading, setLoading] = useState(false);

  const isVente = type === "vendre";

  const handleSubmit = async () => {
    if (!nbActions || !prix || !taux) {
      toast.error("Veuillez remplir tous les champs.");
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');
      const API_URL = import.meta.env.VITE_API_URL;
      
      const response = await fetch(`${API_URL}/api/player-decisions`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          bourse: {
            [categoryKey]: {
              nature: type,
              nbActions: Number(nbActions),
              prixUnitaire: Number(prix),
              tauxDividendes: Number(taux)
            }
          }
        })
      });

      const result = await response.json();

      if (result.success) {
        toast.success(`✅ ${confirmation} réussi !`);
      } else {
        throw new Error(result.message || "Erreur lors de la sauvegarde.");
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 sm:p-8 bg-white dark:bg-[#1A1D23] shadow-md border border-gray-100 dark:border-[#2E3440] rounded-2xl w-full flex flex-col h-full transition-all duration-300">
      {/* Original Header Structure */}
      <div className="border-b border-gray-100 dark:border-[#2E3440] pb-4 mb-6">
        <p className="font-bold text-gray-900 dark:text-gray-100 text-lg">
          {titre}
        </p>
      </div>

      {/* Inputs Section (Original Layout) */}
      <div className="space-y-6 flex-1 text-sm">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 flex flex-col gap-2">
            <label htmlFor="actions" className="font-semibold text-gray-700 dark:text-gray-300">
                Actions à {type}
            </label>
            <input
              type="number"
              id="actions"
              placeholder={placeholders.actions}
              value={nbActions}
              onChange={(e) => setNbActions(e.target.value)}
              className="w-full px-4 py-2.5 bg-gray-50 dark:bg-[#21252D] border border-gray-200 dark:border-[#2E3440] rounded-xl outline-none focus:ring-1 focus:ring-blue-500 font-medium text-gray-900 dark:text-white"
            />
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <label htmlFor="prix" className="font-semibold text-gray-700 dark:text-gray-300">
                Prix {isVente ? "de vente" : "d'achat"}
            </label>
            <input
              type="number"
              id="prix"
              placeholder={placeholders.prix}
              value={prix}
              onChange={(e) => setPrix(e.target.value)}
              className="w-full px-4 py-2.5 bg-gray-50 dark:bg-[#21252D] border border-gray-200 dark:border-[#2E3440] rounded-xl outline-none focus:ring-1 focus:ring-blue-500 font-medium text-gray-900 dark:text-white"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 mt-4">
          <label htmlFor="taux" className="font-semibold text-gray-700 dark:text-gray-300">
              Taux de dividendes (%)
          </label>
          <input
            type="number"
            id="taux"
            placeholder={placeholders.taux}
            min="0"
            max="100"
            step="0.1"
            value={taux}
            onChange={(e) => setTaux(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-[#21252D] border border-gray-200 dark:border-[#2E3440] rounded-xl outline-none focus:ring-1 focus:ring-blue-500 font-medium text-gray-900 dark:text-white"
          />
        </div>
      </div>

      {/* Button (Original Style with Standard Blue) */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className={`mt-10 w-full py-3.5 rounded-xl font-bold uppercase tracking-widest text-white transition-all active:scale-95 ${
          loading ? 'opacity-50 cursor-not-allowed bg-gray-400' : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-100'
        }`}
      >
        {loading ? 'Traitement...' : confirmation}
      </button>
    </div>
  );
}

export default Cart;
