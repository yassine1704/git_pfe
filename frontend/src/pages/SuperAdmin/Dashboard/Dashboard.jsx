import React from 'react'

function DashboardSuperAdmin() {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}


            <div className="flex">
                <main className="flex-1 p-8 mt-16">
                    <h1 className="text-3xl font-bold text-gray-800 mb-8">
                        Tableau de bord Super Admin
                    </h1>

                    {/* Contenu du dashboard */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-xl font-semibold mb-4">
                                Statistiques Jeux
                            </h2>
                            {/* Ajoutez vos statistiques ici */}
                        </div>

                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-xl font-semibold mb-4">
                                Événements Récents
                            </h2>
                            {/* Liste des événements récents */}
                        </div>

                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-xl font-semibold mb-4">
                                Actions Rapides
                            </h2>
                            {/* Boutons d'action rapide */}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}

export default DashboardSuperAdmin