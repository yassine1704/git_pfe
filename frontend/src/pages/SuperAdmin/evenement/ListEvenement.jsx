import React, { useState, useEffect } from 'react';
import api from '../../../api/axios';
import { toast } from 'react-toastify';
import AddEvent from './AddEvenement';
import UpdateEvent from './EditEvenement';

const EventList = () => {
  const [view, setView] = useState('list'); // 'list', 'add', 'update'
  const [events, setEvents] = useState([]);
  const [existingImpacts, setExistingImpacts] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEvents();
    fetchImpacts();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await api.get('/events');
      const eventsWithImpacts = await Promise.all(
        response.data.data.map(async (event) => {
          try {
            const impactsResponse = await api.get(`/events/${event._id}/impacts`);
            return {
              ...event,
              impacts: impactsResponse.data.data.map(impact => ({
                ...impact,
                impact: impact.impact || { typeImpact: 'Impact non défini' },
                groupeN: impact.groupeN || 0
              }))
            };
          } catch (error) {
            console.error(`Error fetching impacts for event ${event._id}:`, error);
            return {
              ...event,
              impacts: []
            };
          }
        })
      );
      setEvents(eventsWithImpacts);
    } catch (error) {
      console.error('Erreur lors du chargement des événements:', error);
      toast.error('Erreur lors du chargement des événements');
    } finally {
      setLoading(false);
    }
  };

  const fetchImpacts = async () => {
    try {
      const response = await api.get('/impacts');
      setExistingImpacts(response.data.data);
    } catch (error) {
      toast.error('Erreur lors du chargement des impacts');
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (window.confirm('Voulez-vous vraiment supprimer cet événement ?')) {
      try {
        await api.delete(`/events/${eventId}`);
        toast.success('Événement supprimé avec succès');
        fetchEvents();
      } catch (error) {
        toast.error('Erreur lors de la suppression de l\'événement');
      }
    }
  };

  const handleEditEvent = (event) => {
    setSelectedEvent(event);
    setView('update');
  };

  const handleAddEvent = () => {
    setSelectedEvent(null);
    setView('add');
  };

  const handleBackToList = () => {
    setView('list');
    setSelectedEvent(null);
  };

  const groupedImpacts = (impacts) => {
    return impacts.reduce((acc, impact) => {
      const groupN = impact.groupeN?.toString() ?? '0';
      if (!acc[groupN]) acc[groupN] = [];
      acc[groupN].push(impact);
      return acc;
    }, {});
  };

  if (view === 'add') {
    return (
      <AddEvent
        existingImpacts={existingImpacts}
        onSuccess={() => {
          fetchEvents();
          setView('list');
        }}
        onCancel={handleBackToList}
      />
    );
  }

  if (view === 'update' && selectedEvent) {
    return (
      <UpdateEvent
        event={selectedEvent}
        existingImpacts={existingImpacts}
        onSuccess={() => {
          fetchEvents();
          setView('list');
        }}
        onCancel={handleBackToList}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white py-8 w-full md:pl-72">
      <div className="px-4 lg:px-8 mx-auto w-full">
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#2C3E50] p-4 rounded-lg shadow-lg mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h1 className="text-xl sm:text-2xl font-bold text-white text-center sm:text-left">
              Gestion des Événements
            </h1>
            <button
              onClick={handleAddEvent}
              className="w-full sm:w-auto px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-200"
            >
              Ajouter un événement
            </button>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Événement
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Impacts par Round
                    </th>
                    <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {events.map((event) => {
                    const impactsByGroup = groupedImpacts(event.impacts);

                    return (
                      <tr key={event._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            {event.image && (
                              <img
                                src={`data:${event.image.contentType};base64,${event.image.data}`}
                                alt={event.libelle}
                                className="h-12 w-12 object-cover rounded-lg"
                              />
                            )}
                            <div>
                              <div className="text-sm font-medium text-gray-900">
                                {event.libelle}
                              </div>
                              <div className="text-sm text-gray-500">
                                {event.description}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-2">
                            {Object.entries(impactsByGroup)
                              .sort(([a], [b]) => Number(a) - Number(b))
                              .map(([groupN, impacts]) => (
                                <div key={groupN} className="border-l-2 border-blue-500 pl-3 mb-3">
                                  <div className="text-sm font-medium text-gray-900 mb-1">
                                    {groupN === '0' ? 'Groupe N' : `Groupe N+${groupN}`}
                                  </div>
                                  <div className="space-y-1 pl-2">
                                    {impacts.map((impact, idx) => (
                                      <div key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                                        <span className="font-medium">
                                          {impact.impact?.typeImpact || 'Impact non défini'}
                                        </span>
                                        <span className="text-gray-500">
                                          ({impact.tauxImpact}%)
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              ))}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => handleDeleteEvent(event._id)}
                              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                            >
                              Supprimer
                            </button>
                            <button
                              onClick={() => handleEditEvent(event)}
                              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                            >
                              Modifier
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              </div>
              {events.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  Aucun événement disponible. Cliquez sur "Ajouter un événement" pour commencer.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventList;