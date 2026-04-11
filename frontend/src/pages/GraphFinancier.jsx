import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { BarChart2, Building2, Truck, Rocket } from "lucide-react";

/* =======================
   Card Finance Component
======================= */
function Cardfinance({ type, icon: Icon, list, bg = "bg-white" }) {
  return (
    <div
      className={`p-5 shadow border border-gray-200 rounded-lg w-[25rem] ${bg} dark:bg-gray-800`}
    >
      <div className="flex items-center gap-2 w-full border-b border-gray-200 dark:border-gray-700 pb-2 mb-3">
        <Icon className="h-5 w-5 text-blue-600" />
        <p className="font-semibold text-black dark:text-white">{type}</p>
      </div>

      {list.map((item, index) => (
        <div key={index} className="flex pt-3 items-start gap-4">
          <div
            className={`w-1 min-h-16 rounded ${
              index % 2 === 0 ? "bg-green-500" : "bg-red-500"
            }`}
          />
          <div className="text-gray-800 dark:text-gray-300">
            <p className="font-semibold text-lg">{item.name}</p>
            <p className="text-sm">
              Actions: {item.actions} | Prix: {item.prix}
            </p>
            <p
              className={`font-semibold ${
                item.dividende.startsWith("-")
                  ? "text-red-600"
                  : "text-green-600"
              }`}
            >
              Dividendes: {item.dividende}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =======================
   Graph Data
======================= */
const rawData = [
  { name: "Janv. 2024", variation: 5 },
  { name: "Févr. 2024", variation: 12 },
  { name: "Mars 2024", variation: 18 },
  { name: "Avr. 2024", variation: 9 },
  { name: "Mai 2024", variation: -3 },
  { name: "Juin 2024", variation: -10 },
  { name: "Juil. 2024", variation: -17 },
  { name: "Août 2024", variation: -7 },
  { name: "Sept. 2024", variation: 2 },
  { name: "Oct. 2024", variation: 10 },
  { name: "Nov. 2024", variation: 20 },
  { name: "Déc. 2024", variation: 25 },
];

/* =======================
   Gradient Generator
======================= */
function getGradientStops(data) {
  const stops = [];

  for (let i = 1; i < data.length; i++) {
    const slope = data[i].variation - data[i - 1].variation;
    stops.push({
      offset: `${(i / (data.length - 1)) * 100}%`,
      color: slope >= 0 ? "#22c55e" : "#ef4444",
    });
  }

  stops.unshift({
    offset: "0%",
    color:
      data[1].variation - data[0].variation >= 0
        ? "#22c55e"
        : "#ef4444",
  });

  return stops;
}

/* =======================
   Main Component
======================= */
function GraphFinancier() {
  const [filter, setFilter] = useState("all");

  const filteredData =
    filter === "last6"
      ? rawData.slice(-6)
      : filter === "last3"
      ? rawData.slice(-3)
      : rawData;

  const currentValue = filteredData.at(-1)?.variation;
  const maxValue = Math.max(...filteredData.map((d) => d.variation));
  const minValue = Math.min(...filteredData.map((d) => d.variation));

  const entreprises = [
    {
      name: "TechCorp SA",
      actions: "100,000",
      prix: "€85.50",
      dividende: "+3.2%",
    },
    {
      name: "InnovateInc",
      actions: "95,000",
      prix: "€72.30",
      dividende: "-1.8%",
    },
  ];

  const fournisseurs = [
    {
      name: "SupplyChain Ltd",
      actions: "80,000",
      prix: "€45.20",
      dividende: "+2.1%",
    },
    {
      name: "LogiFlow",
      actions: "120,000",
      prix: "€38.75",
      dividende: "+0.5%",
    },
  ];

  const startups = [
    {
      name: "NextGen AI",
      actions: "25,000",
      prix: "€125.80",
      dividende: "+8.7%",
    },
    {
      name: "CloudTech",
      actions: "35,000",
      prix: "€95.40",
      dividende: "+4.3%",
    },
  ];

  return (
    <div className="w-full bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 mt-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
          <BarChart2 className="text-blue-600" />
          Tableau Financier - Actions
        </h1>

        <select
          className="border rounded px-3 py-1 text-sm bg-white dark:bg-gray-700 dark:text-white"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">Tout</option>
          <option value="last6">6 derniers mois</option>
          <option value="last3">3 derniers mois</option>
        </select>
      </div>

      {/* Chart */}
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={filteredData}>
            <defs>
              <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                {getGradientStops(filteredData).map((s, i) => (
                  <stop key={i} offset={s.offset} stopColor={s.color} />
                ))}
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis unit="%" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="variation"
              stroke="url(#lineGradient)"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <Stat title="Variation Actuelle" value={currentValue} />
        <Stat title="Plus Haute Valeur" value={maxValue} color="blue" />
        <Stat title="Plus Basse Valeur" value={minValue} color="red" />
      </div>

      {/* Cards */}
      <div className="flex flex-wrap justify-center gap-12 mt-16">
        <Cardfinance
          type="Entreprises Concurrentes"
          icon={Building2}
          list={entreprises}
        />
        <Cardfinance
          type="Fournisseurs"
          icon={Truck}
          list={fournisseurs}
        />
        <Cardfinance type="Startups" icon={Rocket} list={startups} />
      </div>
    </div>
  );
}

/* =======================
   Stat Component
======================= */
function Stat({ title, value, color }) {
  const textColor =
    color === "blue"
      ? "text-blue-600"
      : color === "red"
      ? "text-red-600"
      : value >= 0
      ? "text-green-600"
      : "text-red-600";

  return (
    <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded shadow text-center">
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`text-xl font-bold ${textColor}`}>
        {value >= 0 ? `+${value}%` : `${value}%`}
      </p>
    </div>
  );
}
export default  GraphFinancier;
