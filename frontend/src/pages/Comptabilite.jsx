import {
  BarChart,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Info,
} from "lucide-react";
function Comptabilite() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Content */}
      <div className="flex flex-1">
        {/* Main */}
        <div className="flex-1 p-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <span>Jeux</span>
            <ArrowRight size={14} />
            <span className="font-semibold text-gray-900">
              Comptabilité
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Solde Intermédiaire
          </h1>

          {/* Section */}
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Solde intermédiaire
          </h2>

          {/* Finance Card */}
          <div className="bg-white rounded-xl shadow overflow-hidden max-w-2xl">
            {/* CA */}
            <div className="bg-blue-100 px-4 py-3 flex items-center gap-3 font-semibold text-blue-900">
              <BarChart size={22} />
              Chiffre d'affaires (CA)
            </div>
            <div className="flex justify-between px-4 py-3 bg-yellow-50 border-t text-sm">
              <span>Ventes</span>
              <span className="font-medium">10</span>
            </div>

            {/* Spacer */}
            <div className="h-6" />

            {/* Stock */}
            <div className="bg-blue-100 px-4 py-3 flex items-center gap-3 font-semibold text-blue-900">
              <TrendingUp size={22} />
              Variation du stock
            </div>
            <div className="flex justify-between px-4 py-3 bg-yellow-50 border-t text-sm">
              <span>Ventes</span>
              <span className="font-medium">10</span>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <aside className="w-80 bg-white border-l p-6 hidden lg:block">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">
            Conseils de l'expert
          </h3>

          <div className="space-y-4">
            {/* Success Tip */}
            <div className="flex gap-3 p-3 rounded-lg bg-green-50">
              <CheckCircle className="text-green-600 mt-1" size={20} />
              <div>
                <p className="font-medium text-gray-900">
                  Vérifier votre plan de financement
                </p>
                <p className="text-sm text-gray-500">
                  Conseil initial
                </p>
              </div>
            </div>

            {/* Warning Tip */}
            <div className="flex gap-3 p-3 rounded-lg bg-yellow-50">
              <AlertCircle className="text-yellow-600 mt-1" size={20} />
              <p className="text-sm text-gray-800">
                Attention aux délais de validation de dossier.
              </p>
            </div>
          </div>

          {/* Illustration */}
          <div className="mt-8">
            <div className="h-32 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 text-sm">
              Illustration Expert
            </div>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="bg-blue-600 text-white py-3 flex justify-center items-center gap-2">
        <span className="text-sm font-medium">📘 Tutoriel Banque</span>
        <Info size={16} />
      </footer>
    </div>
  );
}
export default Comptabilite;