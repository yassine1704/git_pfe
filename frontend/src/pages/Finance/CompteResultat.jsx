import React from "react";
import { ArrowRight } from "lucide-react";
import Bill from "../../assets/icons/Bill.png";
import Unread from "../../assets/icons/Unread.png";
/* =======================
   Simple Bar Chart
======================= */
const BarChart = ({ data }) => {
  const max = Math.max(...data.map(d => d.value));

  return (
    <div className="flex items-end gap-6 h-52">
      {data.map((d, i) => (
        <div key={i} className="flex flex-col items-center text-xs sm:text-sm">
          <div
            className="w-10 rounded-lg transition-all duration-300"
            style={{
              height: `${(d.value / max) * 100}%`,
              backgroundColor: d.color,
            }}
          />
          <span className="mt-2 font-medium text-gray-700 text-center">
            {d.label}
          </span>
          <span className="text-gray-500 text-xs">
            {d.value.toLocaleString()} €
          </span>
        </div>
      ))}
    </div>
  );
};

/* =======================
   Main Component
======================= */
const CompteResultat = () => {
  const produits = [
    { label: "Chiffre d'affaires", value: 220000 },
    { label: "Autres produits", value: 15000 },
  ];

  const charges = [
    { label: "Charges d'exploitation", value: 130000 },
    { label: "Charges financières", value: 25000 },
  ];

  const totalProduits = produits.reduce((s, p) => s + p.value, 0);
  const totalCharges = charges.reduce((s, c) => s + c.value, 0);
  const ebitda = totalProduits - charges[0].value;
  const resultatNet = ebitda - charges[1].value;

  return (
    <div className="flex flex-col h-full overflow-hidden bg-gray-100">
      
      {/* Scrollable content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <span>Jeux</span>
            <ArrowRight size={16} className="text-gray-400" />
            <span className="font-semibold text-gray-900">
              Compte de Résultat
            </span>
          </div>

          {/* Title */}
          <h2 className="text-xl sm:text-2xl font-bold text-blue-900 mb-6">
            Compte de Résultat
          </h2>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            
            {/* PRODUITS */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="bg-blue-50 px-4 py-3 font-semibold text-blue-700 border-b">
                Produits
              </div>
              {produits.map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between px-4 py-3 text-sm bg-gray-50 text-gray-700"
                >
                  <span>{item.label}</span>
                  <span>{item.value.toLocaleString()} €</span>
                </div>
              ))}
              <div className="flex justify-between px-4 py-3 bg-orange-50 font-semibold text-orange-700">
                <span>Total Produits</span>
                <span>{totalProduits.toLocaleString()} €</span>
              </div>
            </div>

            {/* CHARGES */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="bg-blue-50 px-4 py-3 font-semibold text-blue-700 border-b">
                Charges
              </div>
              {charges.map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between px-4 py-3 text-sm bg-gray-50 text-gray-700"
                >
                  <span>{item.label}</span>
                  <span>{item.value.toLocaleString()} €</span>
                </div>
              ))}
              <div className="flex justify-between px-4 py-3 bg-orange-50 font-semibold text-orange-700">
                <span>Total Charges</span>
                <span>{totalCharges.toLocaleString()} €</span>
              </div>
            </div>

            {/* RESULTATS */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="bg-blue-50 px-4 py-3 font-semibold text-blue-700 border-b">
                Résultats
              </div>
              <div className="flex justify-between px-4 py-3 text-sm bg-gray-50 text-gray-700">
                <span>EBITDA</span>
                <span>{ebitda.toLocaleString()} €</span>
              </div>
              <div className="flex justify-between px-4 py-3 bg-green-50 font-semibold text-green-700">
                <span>Résultat Net</span>
                <span>{resultatNet.toLocaleString()} €</span>
              </div>
            </div>

            {/* CHART */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
              <div className="bg-blue-50 px-4 py-3 font-semibold text-blue-700 border-b">
                Évolution Produits vs Charges
              </div>
              <div className="flex justify-center px-4 py-6">
                <BarChart
                  data={[
                    { label: "Produits", value: totalProduits, color: "#167ABC" },
                    { label: "Charges", value: totalCharges, color: "#C2410C" },
                    { label: "Résultat Net", value: resultatNet, color: "#16A34A" },
                  ]}
                />
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Fixed footer */}
      <footer className="bg-blue-600 text-white px-4 sm:px-6 lg:px-8 py-3 text-sm font-medium">
        📘 Tutoriel Compte de Résultat
      </footer>
    </div>
  );
};

export default CompteResultat;
