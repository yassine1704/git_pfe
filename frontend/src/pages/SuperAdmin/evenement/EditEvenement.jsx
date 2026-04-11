import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const UpdateEvent = ({ event: eventToEdit, existingImpacts, onSuccess, onCancel }) => {
  const [event, setEvent] = useState({
    libelle: '',
    description: ''
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [newImpact, setNewImpact] = useState('');
  const [impacts, setImpacts] = useState([...existingImpacts]);
  const [roundGroups, setRoundGroups] = useState([
    { roundOffset: 0, impacts: [] }
  ]);
  const [showTauxModal, setShowTauxModal] = useState(false);
  const [pendingImpact, setPendingImpact] = useState(null);
  const [tauxInput, setTauxInput] = useState('');
  const [loading, setLoading] = useState(false);

  const arrayBufferToBase64 = (buffer) => {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  };

  useEffect(() => {
    if (eventToEdit) {
      setEvent({
        libelle: eventToEdit.libelle,
        description: eventToEdit.description
      });

      // Charger l'image
      if (eventToEdit.image && eventToEdit.image.data) {
        try {
          if (typeof eventToEdit.image.data === 'string') {
            setImagePreview(`data:${eventToEdit.image.contentType};base64,${eventToEdit.image.data}`);
          } else {
            setImagePreview(`data:${eventToEdit.image.contentType};base64,${arrayBufferToBase64(eventToEdit.image.data)}`);
          }
        } catch (error) {
          console.error('Erreur lors du traitement de l\'image:', error);
          toast.error('Erreur lors du chargement de l\'image');
        }
      }

      // Organiser les impacts par groupe
      const impactGroups = eventToEdit.impacts.reduce((groups, impact) => {
        const groupN = impact.groupeN || 0;
        if (!groups[groupN]) {
          groups[groupN] = {
            roundOffset: groupN,
            impacts: []
          };
        }
        
        groups[groupN].impacts.push({
          impactId: impact.impact._id,
          typeImpact: impact.impact.typeImpact,
          tauxImpact: impact.tauxImpact,
          groupeN: groupN
        });
        
        return groups;
      }, {});

      const sortedGroups = Object.values(impactGroups)
        .sort((a, b) => a.roundOffset - b.roundOffset);

      setRoundGroups(sortedGroups.length > 0 ? sortedGroups : [{ roundOffset: 0, impacts: [] }]);
    }
  }, [eventToEdit]);

  useEffect(() => {
    setImpacts(existingImpacts);
  }, [existingImpacts]);

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleCreateImpact = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/impacts', {
        typeImpact: newImpact
      });
      setImpacts([...impacts, response.data.data]);
      setNewImpact('');
      toast.success('Impact créé avec succès');
    } catch (error) {
      toast.error('Erreur lors de la création de l\'impact');
    }
  };

  const addRoundGroup = () => {
    setRoundGroups([
      ...roundGroups,
      { roundOffset: roundGroups.length, impacts: [] }
    ]);
  };

  const removeRoundGroup = (groupIndex) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce groupe d\'impacts ?')) {
      setRoundGroups(prevGroups => 
        prevGroups.filter((_, index) => index !== groupIndex)
      );
    }
  };

  const addImpactToGroup = (groupIndex, impact) => {
    setPendingImpact({ groupIndex, impact });
    setTauxInput('');
    setShowTauxModal(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Format d\'image non supporté. Utilisez JPEG, PNG ou GIF.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error('L\'image ne doit pas dépasser 2MB.');
      return;
    }

    setSelectedFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleTauxModalValidate = () => {
    const tauxNum = parseInt(tauxInput);
    if (isNaN(tauxNum) || tauxNum < -100 || tauxNum > 100) {
      toast.error('Taux invalide. Veuillez entrer un nombre entre -100 et 100.');
      return;
    }
    
    setRoundGroups(prevGroups => {
      const newGroups = [...prevGroups];
      const { groupIndex, impact } = pendingImpact;
      const impactExists = newGroups[groupIndex].impacts.some(
        imp => imp.impactId === impact._id
      );
      if (impactExists) {
        toast.warning('Cet impact existe déjà dans ce groupe');
        return prevGroups;
      }
      newGroups[groupIndex].impacts.push({
        impactId: impact._id,
        typeImpact: impact.typeImpact,
        tauxImpact: tauxNum,
        groupeN: groupIndex
      });
      return newGroups;
    });
    
    setShowTauxModal(false);
    setPendingImpact(null);
    setTauxInput('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('libelle', event.libelle);
      formData.append('description', event.description);
      if (selectedFile) {
        formData.append('image', selectedFile);
      }

      const eventResponse = await axios.put(
        `http://localhost:5000/api/events/${eventToEdit._id}`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' }
        }
      );

      // Mettre à jour les impacts
      if (roundGroups.length > 0) {
        const impactAssociations = roundGroups.flatMap((group, groupIndex) =>
          group.impacts.map((impact) => ({
            impact: impact.impactId,
            tauxImpact: impact.tauxImpact,
            groupeN: groupIndex
          }))
        );

        // D'abord supprimer les anciens impacts
        await axios.delete(`http://localhost:5000/api/events/${eventToEdit._id}/impacts`);
        
        // Puis ajouter les nouveaux
        if (impactAssociations.length > 0) {
          await axios.post(
            `http://localhost:5000/api/events/${eventToEdit._id}/impacts`,
            { impacts: impactAssociations }
          );
        }
      }

      toast.success('Événement modifié avec succès');
      onSuccess();
    } catch (error) {
      console.error('Erreur:', error);
      toast.error(error.response?.data?.message || 'Erreur lors de la modification');
    } finally {
      setLoading(false);
    }
  };

  const removeImpactFromGroup = (groupIndex, impactIndex) => {
    const newGroups = [...roundGroups];
    newGroups[groupIndex].impacts = roundGroups[groupIndex].impacts.filter((_, idx) => idx !== impactIndex);
    setRoundGroups(newGroups);
  };

  const handleCancel = () => {
    setEvent({ libelle: '', description: '' });
    setSelectedFile(null);
    setImagePreview(null);
    setRoundGroups([{ roundOffset: 0, impacts: [] }]);
    onCancel();
  };

  return (
    <div className="min-h-screen bg-white py-8 absolute top-10 left-72 right-0">
      <div className="px-4 lg:px-8 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#2C3E50] p-4 rounded-lg shadow-lg mb-6 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-white">
              Modifier l'événement
            </h1>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors duration-200"
            >
              Retour à la liste
            </button>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">
                Modification de l'événement
              </h2>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                Mode modification
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4 border-b pb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Libellé</label>
                  <input
                    type="text"
                    value={event.libelle}
                    onChange={(e) => setEvent({...event, libelle: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    value={event.description}
                    onChange={(e) => setEvent({...event, description: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    rows="3"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Image</label>
                  <div className="mt-1 flex items-center space-x-4">
                    <input
                      type="file"
                      onChange={handleImageChange}
                      accept="image/jpeg,image/png,image/gif"
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 
                        file:rounded-full file:border-0 file:text-sm file:font-semibold 
                        file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    {imagePreview && (
                      <div className="relative h-20 w-20">
                        <img
                          src={imagePreview}
                          alt="Aperçu"
                          className="h-full w-full object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedFile(null);
                            setImagePreview(null);
                          }}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 
                            hover:bg-red-600 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    Laissez vide pour conserver l'image actuelle
                  </p>
                </div>
              </div>

              <div className="space-y-4 border-b pb-6">
                <h3 className="text-lg font-medium text-gray-900">Gestion des impacts</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newImpact}
                    onChange={(e) => setNewImpact(e.target.value)}
                    placeholder="Nouveau type d'impact"
                    className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={handleCreateImpact}
                    className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
                  >
                    Créer
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Impacts par groupe</h3>
                  <button
                    type="button"
                    onClick={addRoundGroup}
                    className="px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600"
                  >
                    Ajouter un groupe
                  </button>
                </div>

                {roundGroups.map((group, groupIndex) => (
                  <div key={groupIndex} className="border p-4 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-medium">
                        {groupIndex === 0 ? 'Round N' : `Round N+${groupIndex}`}
                      </h4>
                      {groupIndex > 0 && (
                        <button
                          type="button"
                          onClick={() => removeRoundGroup(groupIndex)}
                          className="text-red-500 hover:text-red-700 text-sm"
                        >
                          Supprimer ce groupe
                        </button>
                      )}
                    </div>

                    <div className="space-y-2 mb-4">
                      {group.impacts.map((impact, impactIndex) => (
                        <div key={impactIndex} className="flex items-center justify-between bg-white p-2 rounded">
                          <div className="flex items-center space-x-2">
                            <span>{impact.typeImpact}</span>
                            <span className="text-gray-500">({impact.tauxImpact}%)</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeImpactFromGroup(groupIndex, impactIndex)}
                            className="text-red-500 hover:text-red-700"
                          >
                            Retirer
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <select
                        className="form-select block w-full rounded-md border-gray-300"
                        onChange={(e) => {
                          const selectedImpact = impacts.find(i => i._id === e.target.value);
                          if (selectedImpact) {
                            addImpactToGroup(groupIndex, selectedImpact);
                          }
                        }}
                        value=""
                      >
                        <option value="">Ajouter un impact...</option>
                        {impacts.map(impact => (
                          <option key={impact._id} value={impact._id}>
                            {impact.typeImpact}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end space-x-4 pt-6 border-t">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
                  disabled={loading}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Modification...
                    </span>
                  ) : (
                    'Enregistrer les modifications'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {showTauxModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-xs">
            <h3 className="text-lg font-semibold mb-4">Entrer le taux d'impact</h3>
            <input
              type="number"
              min="-100"
              max="100"
              value={tauxInput}
              onChange={e => setTauxInput(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4"
              placeholder="Taux entre -100 et 100"
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setShowTauxModal(false);
                  setPendingImpact(null);
                  setTauxInput('');
                }}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Annuler
              </button>
              <button
                onClick={handleTauxModalValidate}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Valider
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpdateEvent;