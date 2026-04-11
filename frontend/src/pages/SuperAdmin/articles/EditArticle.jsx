import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditArticle = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [articleData, setArticleData] = useState({
    nom: "",
    description: "",
  });

  const initialGammes = [
    { typeGamme: "bas", dimension: 0, prixMoyenDepart: 0, limitePsychologique: 0, image: null, imagePreview: null },
    { typeGamme: "moyen", dimension: 0, prixMoyenDepart: 0, limitePsychologique: 0, image: null, imagePreview: null },
    { typeGamme: "haut", dimension: 0, prixMoyenDepart: 0, limitePsychologique: 0, image: null, imagePreview: null },
  ];

  const [gammes, setGammes] = useState(initialGammes);

  /* ================= FETCH ================= */
  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, [id]);

  const fetchData = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/articles/api/${id}`);
      if (res.data.success) {
        const { article, gammes } = res.data.data;

        setArticleData({
          nom: article.nom,
          description: article.description,
        });

        const updatedGammes = initialGammes.map((g) => {
          const found = gammes.find((x) => x.typeGamme === g.typeGamme);
          return found
            ? {
                ...g,
                dimension: found.dimension,
                prixMoyenDepart: found.prixMoyenDepart,
                limitePsychologique: found.limitePsychologique,
                imagePreview: found.image
                  ? `data:${found.image.contentType};base64,${found.image.data}`
                  : null,
              }
            : g;
        });

        setGammes(updatedGammes);
      }
    } catch (err) {
      setErrorMessage("Erreur lors du chargement");
    } finally {
      setLoading(false);
    }
  };

  /* ================= HANDLERS ================= */
  const handleArticleChange = (e) => {
    setArticleData({ ...articleData, [e.target.name]: e.target.value });
  };

  const handleGammeChange = (index, field, value) => {
    const updated = [...gammes];
    updated[index][field] = Number(value);
    setGammes(updated);
  };

  const handleGammeImageChange = (index, e) => {
    const file = e.target.files[0];
    if (!file) return;

    const updated = [...gammes];
    updated[index].image = file;
    updated[index].imagePreview = URL.createObjectURL(file);
    setGammes(updated);
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const formData = new FormData();
      formData.append("nom", articleData.nom);
      formData.append("description", articleData.description);

      formData.append(
        "gammes",
        JSON.stringify(
          gammes.map(({ typeGamme, dimension, prixMoyenDepart, limitePsychologique }) => ({
            typeGamme,
            dimension,
            prixMoyenDepart,
            limitePsychologique,
          }))
        )
      );

      gammes.forEach((g, index) => {
        if (g.image instanceof File) {
          formData.append("images", g.image);
          formData.append("imageIndices", index);
        }
      });

      const res = await axios.put(
        `http://localhost:5000/articles/api/update/${id}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (res.data.success) {
        setSuccessMessage("Article modifié avec succès");
        setTimeout(() => navigate("/list-article"), 1500);
      }
    } catch (err) {
      setErrorMessage(err.response?.data?.message || "Erreur lors de la mise à jour");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Chargement...</div>;
  }

  return (
    <div className="h-full overflow-y-auto bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl shadow-lg p-6 mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Modifier l’Article
          </h1>
          <p className="text-gray-400 text-sm">
            Modifiez les informations et les gammes de l’article
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Article Info */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-5 bg-gray-800">
              <h2 className="text-lg font-semibold text-white">
                Informations de l'Article
              </h2>
            </div>

            <div className="p-6 space-y-6">
              <input
                type="text"
                name="nom"
                value={articleData.nom}
                onChange={handleArticleChange}
                placeholder="Nom de l'article"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gray-800"
              />

              <textarea
                rows={4}
                name="description"
                value={articleData.description}
                onChange={handleArticleChange}
                placeholder="Description"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gray-800"
              />
            </div>
          </div>

          {/* Gammes */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-5 bg-gray-800">
              <h2 className="text-lg font-semibold text-white">
                Gammes Disponibles
              </h2>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gammes.map((gamme, index) => (
                <div key={gamme.typeGamme} className="bg-gray-50 rounded-lg p-4 border">
                  <h3 className="font-medium mb-4">
                    Gamme {gamme.typeGamme}
                  </h3>

                  <div className="space-y-4">
                    <input
                      type="number"
                      placeholder="Dimension"
                      value={gamme.dimension}
                      onChange={(e) => handleGammeChange(index, "dimension", e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border"
                    />

                    <input
                      type="number"
                      placeholder="Prix Moyen Départ"
                      value={gamme.prixMoyenDepart}
                      onChange={(e) => handleGammeChange(index, "prixMoyenDepart", e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border"
                    />

                    <input
                      type="number"
                      placeholder="Limite Psychologique"
                      value={gamme.limitePsychologique}
                      onChange={(e) => handleGammeChange(index, "limitePsychologique", e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border"
                    />

                    <input
                      type="file"
                      onChange={(e) => handleGammeImageChange(index, e)}
                      className="w-full text-sm"
                    />

                    {gamme.imagePreview && (
                      <img
                        src={gamme.imagePreview}
                        alt="preview"
                        className="h-32 w-full object-cover rounded-lg"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Messages */}
          {errorMessage && <div className="bg-red-100 text-red-700 p-4 rounded-lg">{errorMessage}</div>}
          {successMessage && <div className="bg-green-100 text-green-700 p-4 rounded-lg">{successMessage}</div>}

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:bg-gray-400"
            >
              {isSubmitting ? "Modification..." : "Enregistrer les modifications"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default EditArticle;
