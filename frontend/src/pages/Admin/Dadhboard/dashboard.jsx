import React from 'react';
import { useNavigate } from 'react-router-dom';

const DashboardAdmin = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Page Title */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Tableau de bord Admin
        </h1>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Mes Jeux */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Mes Jeux</h2>
          <p className="text-gray-600">
            Gérez vos jeux et leurs configurations
          </p>
          <button
            onClick={() => navigate('/gameslisteAdmine')}
            className="mt-4 w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Voir mes jeux
          </button>
        </div>

        {/* Joueurs Assignés */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">
            Joueurs Assignés
          </h2>
          <p className="text-gray-600">
            Suivez les joueurs assignés à vos jeux
          </p>
        </div>

        {/* Actions Rapides */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">
            Actions Rapides
          </h2>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/gameslisteAdmine')}
              className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
            >
              Voir mes jeux
            </button>
            <button
              className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
            >
              Gérer les joueurs
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardAdmin;
