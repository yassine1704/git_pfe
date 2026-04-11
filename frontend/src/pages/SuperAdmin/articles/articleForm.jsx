import React, { useState } from 'react';
import axios from 'axios';

// Ajouter l'import de useNavigate
import { useNavigate } from 'react-router-dom';

const AjoutArticle = () => {
  // Ajouter le hook useNavigate
  const navigate = useNavigate();

  const [articleData, setArticleData] = useState({
    nom: '',
    description: ''
  });

  const [gammes, setGammes] = useState([
    {
      typeGamme: 'bas',
      dimension: 0,
      prixMoyenDepart: 0,
      limitePsychologique: 0,
      image: null,
      imagePreview: null
    },
    {
      typeGamme: 'moyen',
      dimension: 0,
      prixMoyenDepart: 0,
      limitePsychologique: 0,
      image: null,
      imagePreview: null
    },
    {
      typeGamme: 'haut',
      dimension: 0,
      prixMoyenDepart: 0,
      limitePsychologique: 0,
      image: null,
      imagePreview: null
    }
  ]);

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleArticleChange = (e) => {
    const { name, value } = e.target;
    setArticleData(prev => ({ ...prev, [name]: value }));
  };

  const handleGammeChange = (index, field, value) => {
    const newGammes = [...gammes];
    if (field === 'dimension' || field === 'prixMoyenDepart' || field === 'limitePsychologique') {
      // Convertir en nombre et valider
      const numeroValue = parseFloat(value);
      if (isNaN(numeroValue) || numeroValue < 0) {
        setErrorMessage(`La valeur doit être un nombre positif pour ${field}`);
        return;
      }
      newGammes[index][field] = numeroValue;
    } else {
      newGammes[index][field] = value;
    }
    setGammes(newGammes);
  };

  const handleGammeImageChange = (index, e) => {
    const file = e.target.files[0];
    if (!file) {
      setErrorMessage(`Aucune image sélectionnée pour la gamme ${gammes[index].typeGamme}`);
      return;
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      setErrorMessage(`Format d'image non supporté pour la gamme ${gammes[index].typeGamme}. Utilisez JPEG, PNG ou GIF.`);
      return;
    }



    // Créer une copie du tableau des gammes
    const newGammes = [...gammes];

    // Mettre à jour l'image et son aperçu pour la gamme spécifique
    newGammes[index] = {
      ...newGammes[index],
      image: file,
      imagePreview: URL.createObjectURL(file)
    };

    // Mettre à jour l'état
    setGammes(newGammes);
    setErrorMessage('');

    // Log pour debug
    console.log(`Image ajoutée pour la gamme ${gammes[index].typeGamme}:`, {
      name: file.name,
      type: file.type,
      size: `${(file.size / (1024 * 1024)).toFixed(2)}MB`
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      // Vérification basique
      if (!articleData.nom.trim() || !articleData.description.trim()) {
        throw new Error("Le nom et la description de l'article sont requis");
      }

      // Vérifier si l'article existe déjà
      const checkResponse = await axios.post(
        'http://localhost:5000/articles/api/check-article',
        { nom: articleData.nom.trim() }
      );

      if (checkResponse.data.exists) {
        setErrorMessage(checkResponse.data.message);
        setIsSubmitting(false);
        return;
      }

      // Validation des gammes...
      for (const gamme of gammes) {
        if (typeof gamme.dimension !== 'number' || gamme.dimension <= 0) {
          throw new Error(`La dimension est requise pour la gamme ${gamme.typeGamme}`);
        }
        if (typeof gamme.prixMoyenDepart !== 'number' || gamme.prixMoyenDepart <= 0) {
          throw new Error(`Le prix moyen de départ est requis pour la gamme ${gamme.typeGamme}`);
        }
        if (typeof gamme.limitePsychologique !== 'number' || gamme.limitePsychologique <= 0) {
          throw new Error(`La limite psychologique est requise pour la gamme ${gamme.typeGamme}`);
        }
        if (!gamme.image) {
          throw new Error(`Une image est requise pour la gamme ${gamme.typeGamme}`);
        }
      }

      const formData = new FormData();
      formData.append('nom', articleData.nom.trim());
      formData.append('description', articleData.description.trim());

      // Add gammes data without imageIndex and keep dimension as number
      const gammesData = gammes.map(gamme => ({
        typeGamme: gamme.typeGamme,
        dimension: gamme.dimension,
        prixMoyenDepart: gamme.prixMoyenDepart,
        limitePsychologique: gamme.limitePsychologique
      }));

      formData.append('gammes', JSON.stringify(gammesData));

      // Add images
      gammes.forEach(gamme => {
        if (gamme.image) {
          formData.append('images', gamme.image);
        }
      });

      const response = await axios.post(
        'http://localhost:5000/articles/api/create-with-gammes',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      if (response.data.success) {
        setSuccessMessage(response.data.message);
        // Attendre un court instant pour montrer le message de succès
        setTimeout(() => {
          // Rediriger vers la liste des jeux super admin
          navigate('/list-Article');
        }, 1500);
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      console.error('Erreur détaillée:', error);
      setErrorMessage(
        error.response?.data?.message ||
        error.message ||
        'Erreur lors de la création'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl shadow-lg p-6 mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Nouvel Article
          </h1>
          <p className="text-gray-400 text-sm">
            Créez un nouvel article avec ses différentes gammes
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
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom de l'article
                </label>
                <input
                  type="text"
                  name="nom"
                  value={articleData.nom}
                  onChange={handleArticleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gray-800"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={4}
                  name="description"
                  value={articleData.description}
                  onChange={handleArticleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-gray-800"
                />
              </div>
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
                <div
                  key={gamme.typeGamme}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  <h3 className="font-medium text-gray-800 mb-4">
                    Gamme {gamme.typeGamme}
                  </h3>

                  <div className="space-y-4">
                    <input
                      type="number"
                      placeholder="Dimension"
                      value={gamme.dimension}
                      onChange={(e) =>
                        handleGammeChange(index, "dimension", e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-lg border border-gray-200"
                    />

                    <input
                      type="number"
                      placeholder="Prix Moyen Départ"
                      value={gamme.prixMoyenDepart}
                      onChange={(e) =>
                        handleGammeChange(index, "prixMoyenDepart", e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-lg border border-gray-200"
                    />

                    <input
                      type="number"
                      placeholder="Limite Psychologique"
                      value={gamme.limitePsychologique}
                      onChange={(e) =>
                        handleGammeChange(index, "limitePsychologique", e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-lg border border-gray-200"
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
          {errorMessage && (
            <div className="bg-red-100 text-red-700 p-4 rounded-lg">
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div className="bg-green-100 text-green-700 p-4 rounded-lg">
              {successMessage}
            </div>
          )}

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:bg-gray-400"
            >
              {isSubmitting ? "Création..." : "Créer l'article"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AjoutArticle;