import React, { useState, useEffect, useMemo } from "react";
import api from "../../api/axios";
import Chatbot from "../../Components/BanqueChatBot/BanqueChatBot.jsx";
import BanqueDecisions from "./BanqueDecisions";
import TutorielBanque from "./TutorielBanque";
import TutorielBanqueModal from "./TutorielBanqueModal";
import "./styles/Banque.css";
import Dashboard from "../../Components/dashboard/Dashboard";
import statsService from "../../api/statsService";
import { toast } from 'react-toastify';

export default function Banque() {
  const [banques, setBanques] = useState([]);
  const [selectedBanque, setSelectedBanque] = useState(null);
  const [apport, setApport] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isTutorielOpen, setIsTutorielOpen] = useState(false);

  // --- Dashboard logic starts here ---
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [kpiData, setKpiData] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [adviceItems, setAdviceItems] = useState([]);
  const [activeFilter, setActiveFilter] = useState("Tous");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setDashboardLoading(true);
        const stats = await statsService.getBankingStats();
        setKpiData(stats.kpiData || []);
        setChartData(stats.chartData || []);
        setAdviceItems(stats.adviceItems || []);
      } catch (error) {
        console.error("Error fetching banking stats:", error);
      } finally {
        setDashboardLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const dashboardProps = useMemo(() => ({
    title: "Dashboard Banque & Finance",
    chartTitle: "Performance Financière",
    kpiData,
    chartData: chartData.map(d => ({ date: d.date, value: d[activeFilter] || 0 })),
    adviceItems,
    activeFilter,
    filterOptions: ["Tous", "Endettement", "Cash-flow"],
    onFilterChange: setActiveFilter,
    loading: dashboardLoading
  }), [kpiData, chartData, adviceItems, activeFilter, dashboardLoading]);

  useEffect(() => {
    fetchBanques();
  }, []);

  const fetchBanques = async () => {
    try {
      const resp = await api.get("/banques");
      setBanques(resp.data.data);
      setLoading(false);
    } catch (err) {
      console.error("Erreur fetch banques:", err);
      toast.error("Impossible de charger les banques.");
      setLoading(false);
    }
  };

  const handleSoumettreEmprunt = async () => {
    if (!selectedBanque) {
      toast.warning("Veuillez sélectionner une banque.");
      return;
    }

    if (apport < selectedBanque.minimumApport) {
      toast.error(`Apport insuffisant. Cette banque exige un minimum de ${selectedBanque.minimumApport} TND.`);
      return;
    }

    try {
      setSubmitting(true);
      const data = {
        banque: selectedBanque._id,
        round: 1, // Devrait être dynamique idéalement
        apport: Number(apport),
      };

      const resp = await api.post("/emprunts", data);
      toast.success("Demande d'emprunt soumise avec succès !");
      setSelectedBanque(null);
      setApport(0);
    } catch (err) {
      console.error("Erreur soumission:", err);
      const msg = err.response?.data?.message || "Erreur lors de la soumission.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-red-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-gray-50 flex flex-col overflow-x-hidden p-0 sm:p-2 lg:p-4">
      <div className="max-w-[1500px] mx-auto space-y-8 w-full">
        {/* Top Section - Dashboard */}
        <Dashboard {...dashboardProps} />

        {/* Middle Section - Decisions */}
        <div className="w-full">
          <BanqueDecisions
            banques={banques}
            selectedBanque={selectedBanque}
            setSelectedBanque={setSelectedBanque}
            apport={apport}
            setApport={setApport}
            handleSoumettreEmprunt={handleSoumettreEmprunt}
            loading={submitting}
          />
        </div>
      </div>

      {/* Footer Tutorial Button */}
      <div
        className="max-w-[1500px] mx-auto w-full px-4 sm:px-6 lg:px-8 mt-10 pb-8"
        onClick={() => setIsTutorielOpen(true)}
      >
        <TutorielBanque />
      </div>

      <TutorielBanqueModal isOpen={isTutorielOpen} onClose={() => setIsTutorielOpen(false)} />

      <Chatbot />
    </div>
  );
}
