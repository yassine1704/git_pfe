import React, { useState } from "react";
import { Calendar, CheckCircle, AlertCircle } from "lucide-react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import Bill from "../../assets/icons/Bill.png";
import Unread from "../../assets/icons/Unread.png";
const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#ef4444"];

const BANKS = [
    {
        id: 1,
        nom: "Banque Centrale",
        montant: 100000,
        duree: 12,
        taux: 3,
        grace: 1,
        dossier: 7,
        max: 500000,
        minApport: 10000,
        image: "/images/banque1.png",
    },
    {
        id: 2,
        nom: "Banque Populaire",
        montant: 75000,
        duree: 8,
        taux: 4,
        grace: 0,
        dossier: 5,
        max: 300000,
        minApport: 8000,
        image: "/images/banque2.png",
    },
    {
        id: 3,
        nom: "Banque Internationale",
        montant: 120000,
        duree: 10,
        taux: 5,
        grace: 2,
        dossier: 10,
        max: 600000,
        minApport: 15000,
        image: "/images/banque3.png",
    },
];
function Banque() {
    const [selected, setSelected] = useState(null);
    const [apport, setApport] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const submit = async () => {
        if (!selected) {
            setError("Veuillez sélectionner une banque.");
            return;
        }
        if (!apport || Number(apport) < selected.minApport) {
            setError(`Apport minimum requis : ${selected.minApport} €`);
            return;
        }
        
        try {
            setLoading(true);
            const token = localStorage.getItem('token') || sessionStorage.getItem('token');
            const API_URL = import.meta.env.VITE_API_URL;
            
            // Interest calculation: (Amount * Rate * Duration) / 100
            const interets = (selected.montant * selected.taux * selected.duree) / 100;

            const response = await fetch(`${API_URL}/api/player-decisions`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    comptabilite: {
                        montant: selected.montant,
                        duree: selected.duree,
                        interetsEmprunt: interets
                    }
                })
            });

            const result = await response.json();

            if (result.success) {
                alert("✅ Demande de prêt envoyée et synchronisée !");
                setError("");
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            setError(error.message || "Erreur de synchronisation");
        } finally {
            setLoading(false);
        }
    };

    const chartData = selected
        ? [
            { name: "Prêt", value: selected.montant },
            { name: "Apport", value: Number(apport || 0) },
        ]
        : [];

    return (
        <div className="flex flex-col h-screen bg-gray-100 overflow-hidden">

            {/* SCROLLABLE CONTENT */}
            <main className="flex-1 overflow-y-auto overflow-x-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <h1 className="text-2xl font-bold text-blue-900 mb-6">
                        Banques partenaires
                    </h1>

                    {/* Bank cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {BANKS.map((bank) => (
                            <div
                                key={bank.id}
                                onClick={() => {
                                    setSelected(bank);
                                    setApport("");
                                    setError("");
                                }}
                                className={`cursor-pointer rounded-2xl p-4 bg-gradient-to-br from-blue-100 to-blue-200 shadow-md hover:shadow-xl transition
                                ${selected?.id === bank.id ? "ring-2 ring-blue-600" : ""}`}
                            >
                                <img
                                    src={bank.image}
                                    alt={bank.nom}
                                    className="h-36 w-full object-cover rounded-xl mb-3"
                                />
                                <h3 className="text-lg font-semibold text-blue-900 text-center">
                                    {bank.nom}
                                </h3>
                            </div>
                        ))}
                    </div>

                    {/* Details */}
                    {selected && (
                        <section className="mt-8 bg-blue-100 rounded-xl p-4 sm:p-6 shadow">
                            <h2 className="text-xl font-bold mb-4">
                                Détails – {selected.nom}
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                                <p><b>Montant :</b> {selected.montant} €</p>
                                <p><b>Durée :</b> {selected.duree} trimestres</p>
                                <p><b>Taux :</b> {selected.taux} %</p>
                                <p><b>Délai de grâce :</b> {selected.grace}</p>
                                <p><b>Étude dossier :</b> {selected.dossier} jours</p>
                                <p><b>Maximum prêt :</b> {selected.max} €</p>
                                <p><b>Minimum apport :</b> {selected.minApport} €</p>
                            </div>

                            {/* Apport */}
                            <div className="mt-4 max-w-sm">
                                <label className="block font-medium mb-1">
                                    Votre apport
                                </label>
                                <input
                                    type="number"
                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={apport}
                                    onChange={(e) => setApport(e.target.value)}
                                />
                                {error && (
                                    <p className="text-red-600 text-sm mt-1">{error}</p>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col sm:flex-row gap-3 mt-4">
                                <button
                                    onClick={submit}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
                                >
                                    Soumettre
                                </button>
                                <button
                                    onClick={() => setSelected(null)}
                                    className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded-lg transition"
                                >
                                    Fermer
                                </button>
                            </div>

                            {/* Chart */}
                            {apport && (
                                <div className="mt-6 w-full h-64">
                                    <h3 className="font-semibold mb-2">
                                        Simulation financière
                                    </h3>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={chartData}
                                                dataKey="value"
                                                cx="50%"
                                                cy="50%"
                                                outerRadius={80}
                                            >
                                                {chartData.map((_, i) => (
                                                    <Cell
                                                        key={i}
                                                        fill={COLORS[i % COLORS.length]}
                                                    />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                            <Legend />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            )}
                        </section>
                    )}
                </div>
            </main>

            {/* FOOTER */}
            <footer className="bg-blue-600 shadow-[0_-4px_10px_rgba(22,122,188,0.25)]">
                <div className="flex justify-center items-center gap-4 py-4">
                    <img src={Bill} className="w-6 h-6" />
                    <span className="text-white text-lg font-bold">
                        Tutoriel Commerciale
                    </span>
                    <img src={Unread} className="w-7 h-7" />
                </div>
            </footer>
            <br />            <br /><br />
        </div>

    );
} export default Banque;

