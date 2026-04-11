import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ArticlesList = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const navigate = useNavigate();

  const fetchArticlesWithGammes = async () => {
    setLoading(true);
    setError("");
    try {
      // Utiliser la nouvelle route qui récupère tout en une seule requête
      const response = await axios.get("http://localhost:5000/articles/api/all-with-gammes");
      setArticles(response.data.data);
    } catch (err) {
      setError("Impossible de charger les articles");
      console.error("Erreur:", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteArticle = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cet article et toutes ses gammes ?")) {
      try {
        await axios.delete(`http://localhost:5000/articles/api/delete/${id}`);
        setArticles(prev => prev.filter(article => article._id !== id));
        setSuccessMsg("Article et ses gammes supprimés avec succès");
        setTimeout(() => setSuccessMsg(""), 3000);
      } catch (err) {
        // Afficher l'erreur dans une box élégante
        const msg = err.response?.data?.message || "Erreur lors de la suppression";
        setError(msg);
        setTimeout(() => setError(""), 4000);
        console.error("Erreur:", err);
      }
    }
  };

  const handleEditClick = (article) => {
    navigate(`/article/edit/${article._id}`);
  };

  useEffect(() => {
    fetchArticlesWithGammes();
  }, []);

  if (loading) return <div className="text-center py-8">Chargement...</div>;

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            Nos Articles
          </h1>

          <button
            onClick={() => navigate("/add-article")}
            className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
          >
            Ajouter un article
          </button>
        </div>

        {/* Success message */}
        {successMsg && (
          <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-lg">
            {successMsg}
          </div>
        )}

        {/* Error Toast */}
        {error && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-xl px-4">
            <div className="flex items-center justify-between px-6 py-4 rounded-2xl shadow-lg bg-gradient-to-r from-red-500 to-red-400 text-white">
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="font-semibold">{error}</span>
              </div>
              <button
                onClick={() => setError("")}
                className="text-xl font-bold hover:opacity-80"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Articles */}
        <div className="space-y-6">
          {articles.map(article => (
            <div
              key={article._id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition"
            >
              <div className="p-6 space-y-4">

                {/* Article Header */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {article.nom}
                    </h3>
                    <p className="text-gray-600 mt-1">
                      {article.description}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditClick(article)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => deleteArticle(article._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-lg text-sm"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>

                {/* Gammes */}
                <div className="border-t pt-4">
                  <h4 className="text-lg font-medium mb-4">
                    Gammes
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {article.gammes.map(gamme => (
                      <div
                        key={gamme._id}
                        className="border rounded-lg p-4 bg-gray-50"
                      >
                        <div className="flex justify-between mb-2">
                          <h5 className="font-medium text-gray-700">
                            Gamme {gamme.typeGamme}
                          </h5>
                          <span className="text-sm text-gray-500">
                            {gamme.dimension}
                          </span>
                        </div>

                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Prix moyen:</span>
                            <span className="font-medium">
                              {gamme.prixMoyenDepart}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Limite psy:</span>
                            <span className="font-medium">
                              {gamme.limitePsychologique}
                            </span>
                          </div>
                        </div>

                        {gamme.image?.data && (
                          <img
                            src={`data:${gamme.image.contentType};base64,${gamme.image.data}`}
                            alt=""
                            className="mt-3 h-32 w-full object-cover rounded-md"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

  );
};

export default ArticlesList;