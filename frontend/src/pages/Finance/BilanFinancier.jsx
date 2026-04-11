import React from "react";
import { ArrowRight } from "lucide-react";
import Bill from "../../assets/icons/Bill.png";
import Unread from "../../assets/icons/Unread.png";

/* =======================
   Ring Chart
======================= */
const RingChart = ({ data, colors }) => {
  const total = data.reduce((sum, val) => sum + val.value, 0);
  let currentAngle = -90;

  return (
    <svg viewBox="0 0 180 180" className="w-36 h-36 sm:w-44 sm:h-44">
      {data.map((item, i) => {
        const angle = (item.value / total) * 360;
        const start = currentAngle;
        const end = currentAngle + angle;

        const r = 70;
        const cx = 90;
        const cy = 90;

        const x1 = cx + r * Math.cos((Math.PI * start) / 180);
        const y1 = cy + r * Math.sin((Math.PI * start) / 180);
        const x2 = cx + r * Math.cos((Math.PI * end) / 180);
        const y2 = cy + r * Math.sin((Math.PI * end) / 180);

        const largeArc = angle > 180 ? 1 : 0;

        currentAngle += angle;

        return (
          <path
            key={i}
            d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`}
            fill={colors[i]}
            stroke="white"
            strokeWidth="2"
          />
        );
      })}

      <circle cx="90" cy="90" r="40" fill="white" />
      <text x="90" y="95" textAnchor="middle" className="text-sm font-semibold">
        Bilan
      </text>
    </svg>
  );
};

/* =======================
   Main Component
======================= */
const BilanFinancier = () => {
  const actif = [
    { label: "Immobilisations", value: 120000 },
    { label: "Stocks", value: 80000 },
    { label: "Créances Clients", value: 60000 },
    { label: "Trésorerie", value: 40000 },
  ];

  const passif = [
    { label: "Capitaux propres", value: 100000 },
    { label: "Dettes LT", value: 70000 },
    { label: "Dettes CT", value: 60000 },
  ];

  const actifTotal = actif.reduce((s, a) => s + a.value, 0);
  const passifTotal = passif.reduce((s, p) => s + p.value, 0);

  return (
    <div className="flex overflow-y-auto flex-col w-full min-h-full bg-gray-100 overflow-x-hidden">
      {/* CONTENT */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Jeux</span>
          <ArrowRight size={16} />
          <span className="font-semibold text-gray-900">Bilan Financier</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-blue-900 mb-6">
          Bilan Financier
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* ACTIF */}
          <div className="bg-white rounded-xl shadow">
            <div className="bg-blue-50 px-4 py-3 font-semibold text-blue-700">
              ACTIF
            </div>
            {actif.map((item, i) => (
              <div key={i} className="flex justify-between px-4 py-3 text-sm">
                <span>{item.label}</span>
                <span>{item.value.toLocaleString()} €</span>
              </div>
            ))}
            <div className="flex justify-between px-4 py-3 bg-orange-50 font-semibold">
              <span>Total Actif</span>
              <span>{actifTotal.toLocaleString()} €</span>
            </div>
          </div>

          {/* PASSIF */}
          <div className="bg-white rounded-xl shadow">
            <div className="bg-blue-50 px-4 py-3 font-semibold text-blue-700">
              PASSIF
            </div>
            {passif.map((item, i) => (
              <div key={i} className="flex justify-between px-4 py-3 text-sm">
                <span>{item.label}</span>
                <span>{item.value.toLocaleString()} €</span>
              </div>
            ))}
            <div className="flex justify-between px-4 py-3 bg-orange-50 font-semibold">
              <span>Total Passif</span>
              <span>{passifTotal.toLocaleString()} €</span>
            </div>
          </div>

          {/* CHART */}
          <div className="bg-white rounded-xl shadow flex flex-col">
            <div className="bg-blue-50 px-4 py-3 font-semibold text-blue-700">
              Structure Actif vs Passif
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 p-6">
              <RingChart
                data={[
                  { label: "Actif", value: actifTotal },
                  { label: "Passif", value: passifTotal },
                ]}
                colors={["#167ABC", "#C2B65E"]}
              />

              <div className="text-sm space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-[#167ABC] rounded-full" />
                  Actif : {actifTotal.toLocaleString()} €
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-[#C2B65E] rounded-full" />
                  Passif : {passifTotal.toLocaleString()} €
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="mt-auto w-full bg-blue-600 rounded-t-xl shadow-[0_-4px_10px_rgba(22,122,188,0.25)]">
        <div className="flex justify-center items-center gap-4 py-4">
          <img
            src={Bill}
            alt="Bill icon"
            className="w-6 h-6 object-contain"
          />

          <span className="text-white text-lg font-bold">
            Tutoriel Commerciale
          </span>

          <img
            src={Unread}
            alt="Unread icon"
            className="w-7 h-7 object-contain"
          />
        </div>
      </footer>

    </div>
  );
};

export default BilanFinancier;
