import React, { useState, useMemo } from "react";
import TutorielBourse from "./TutorielBourse";
import TutorielBourseModal from "./TutorielBourseModal";
import Card from "../../Components/Card";
import Cart from "../../Components/Cart";
import Proposition from "../../Components/Proposition";
import ChatBot from "../../Components/ChatBot/ChatBot";
import Dashboard from "../../Components/dashboard/Dashboard";

// Assets
import entr from "../../assets/images/entr.png";
import fournisseur from "../../assets/images/fournisseur.png";
import startup from "../../assets/images/startup.png";

function Bourse() {
  const [isTutorielOpen, setIsTutorielOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Tous");

  const dashboardData = useMemo(() => {
    const kpiData = [
      {
        title: "Valeur Totale du Portefeuille",
        value: "€12,450.00",
        color: "blue",
        workshops: [
          { name: "Entreprises", value: "€8,200" },
          { name: "Fournisseurs", value: "€3,150" },
          { name: "Startups", value: "€1,100" },
        ],
      },
      {
        title: "Dividendes Prévus (Trimestre)",
        value: "€450.00",
        color: "yellow",
        workshops: [
          { name: "Taux Moyen", value: "3.2%" },
          { name: "Meilleur Rendement", value: "5.5%" },
          { name: "Gains Actuels", value: "€280" },
        ],
      },
      {
        title: "Indice Global Marché",
        value: "2,450 pts",
        color: "indigo",
        workshops: [
          { name: "Stabilité", value: "Haute" },
          { name: "Volatilité", value: "12%" },
          { name: "Volume (24h)", value: "1.2M" },
        ],
      },
    ];

    const chartData = [
      { date: "1 FEB", value: 1200 }, { date: "1 MAR", value: 1350 }, { date: "1 APR", value: 1280 },
      { date: "1 MAY", value: 1450 }, { date: "1 JUN", value: 1600 }, { date: "1 JUL", value: 1550 },
      { date: "18 JUL", value: 1720 }
    ];

    const adviceItems = [
      { type: "success", text: "Excellent ! Votre portefeuille est bien diversifié entre les secteurs stables et de croissance." },
      { type: "danger", text: "Attention ! Le secteur des Startups est en zone de sur-achat, une correction est possible." },
      { type: "success", text: "Vos investissements dans les fournisseurs logistiques améliorent votre influence sectorielle." }
    ];

    return {
      title: "Marché Boursier",
      chartTitle: "Historique des Indices",
      kpiData,
      chartData,
      adviceItems,
      activeFilter,
      filterOptions: ["Tous", "Entreprises", "Fournisseurs", "Startups"],
      onFilterChange: setActiveFilter,
      loading: false
    };
  }, [activeFilter]);

  // ORIGINAL DATA FROM StockMarket.jsx
  const categories = [
    {
      titre: "Entreprises",
      icon: entr,
      list: [
        { name: "TechCorp SA", percentage: 2.5, cours: "€125.50", dividendes: "€2.30", actions: "10,000", valeurNette: "€1.2M" },
        { name: "InnovCorp Ltd", percentage: -1.8, cours: "€89.20", dividendes: "€1.85", actions: "8,500", valeurNette: "€850K" },
      ],
    },
    {
      titre: "Fournisseurs",
      icon: fournisseur,
      list: [
        { name: "SupplyChain Pro", percentage: 1.2, cours: "€45.30", dividendes: "€1.20", actions: "5,000", valeurNette: "€450K" },
        { name: "LogisTech Inc", percentage: -0.8, cours: "€32.80", dividendes: "€0.95", actions: "7,200", valeurNette: "€320K" },
      ],
    },
    {
      titre: "Startups",
      icon: startup,
      list: [
        { name: "AI Ventures", percentage: 5.2, cours: "€15.80", dividendes: "€0.50", actions: "2,500", valeurNette: "€95K" },
        { name: "GreenTech Solutions", percentage: 3.1, cours: "€22.40", dividendes: "€0.75", actions: "1,800", valeurNette: "€125K" },
      ],
    },
  ];

  const cardsData = [
    {
      titre: "Décisions de l'entreprise",
      categoryKey: "entreprises",
      confirmation: "Confirmer les décisions",
      type: "vendre",
      bg: "bg-green-600 hover:bg-green-700",
      placeholders: { actions: "1000", prix: "125.50", taux: "3.5" },
    },
    {
      titre: "Proposition d'achat",
      categoryKey: "fournisseurs",
      confirmation: "Proposer l'achat",
      type: "acheter",
      bg: "bg-orange-600 hover:bg-orange-700",
      placeholders: { actions: "500", prix: "45.30", taux: "2.8" },
    },
    {
      titre: "Décisions Startup",
      categoryKey: "startups",
      confirmation: "Confirmer les décisions",
      type: "vendre",
      bg: "bg-purple-600 hover:bg-purple-700",
      placeholders: { actions: "200", prix: "15.80", taux: "4.2" },
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-grow p-0 sm:p-2 lg:p-4">
        <div className="max-w-[1500px] mx-auto space-y-8">

          {/* Dashboard Centralisé */}
          <Dashboard {...dashboardData} />

          {/* Original Page Title Structure (Styled to match app) */}
          <div className="flex items-center justify-between border-b border-gray-100 bg-white dark:bg-[#1A1D23] px-6 py-4 rounded-3xl shadow-sm">
            <p className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">
              Marché Boursier
            </p>
            <div className="flex items-center gap-3 text-xs font-bold text-gray-400">
              <p>Trimestre 1/4</p>
              <p>Iteration 1/2</p>
            </div>
          </div>

          {/* THE ORIGINAL BOURSE CONTENT GRID (Restored) */}
          <div className="flex flex-wrap items-start gap-8 mt-10 justify-center pb-12">

            {/* Marché Actuel (Card components) */}
            {categories.map((category, index) => (
              <div key={index} className="w-full lg:w-[calc(33.333%-2rem)] min-w-[320px]">
                <Card
                  titre={category.titre}
                  icon={category.icon}
                  list={category.list}
                />
              </div>
            ))}

            {/* Décisions components (Cart components) */}
            {cardsData.map((card, index) => (
              <div key={index} className="w-full lg:w-[calc(33.333%-2rem)] min-w-[320px]">
                <Cart
                  bg={card.bg}
                  categoryKey={card.categoryKey}
                  titre={card.titre}
                  confirmation={card.confirmation}
                  type={card.type}
                  placeholders={card.placeholders}
                />
              </div>
            ))}

            {/* Proposition Section */}
            <div className="w-full max-w-[1500px]">
              <Proposition />
            </div>

          </div>
        </div>
      </div>

      {/* Footer Tutorial Button */}
      <div
        className="max-w-[1500px] mx-auto w-full px-4 sm:px-6 lg:px-8 mt-auto pb-8"
        onClick={() => setIsTutorielOpen(true)}
      >
        <TutorielBourse />
      </div>

      <TutorielBourseModal isOpen={isTutorielOpen} onClose={() => setIsTutorielOpen(false)} />

      {/* Floating Chatbot */}
      <ChatBot />
    </div>
  );
}

export default Bourse;
