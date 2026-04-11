import Event from "../../models/SuperAdmin/Event.js";
import Impact from "../../models/SuperAdmin/Impact.js";
import EventImpact from "../../models/SuperAdmin/EventImpact.js";
import Round from "../../models/SuperAdmin/Round.js";
import GameEventImpact from "../../models/SuperAdmin/GameEventImpact.js";
import mongoose from "mongoose";
import multer from 'multer';

// Configuration de multer pour la gestion des fichiers
const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Le fichier doit être une image'));
  }
}).single('image');
// Créer un événement
export const createEvent = async (req, res) => {
  try {
    console.log('Réception requête création événement:', {
      body: req.body,
      file: req.file
    });

    const { libelle, description } = req.body;

    if (!libelle || !description) {
      return res.status(400).json({
        success: false,
        message: 'Le libellé et la description sont requis'
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Une image est requise'
      });
    }

    const event = new Event({
      libelle: libelle.trim(),
      description: description.trim(),
      image: {
        data: req.file.buffer,
        contentType: req.file.mimetype,
        filename: req.file.originalname
      }
    });

    console.log('Sauvegarde de l\'événement...');
    const savedEvent = await event.save();
    console.log('Événement sauvegardé:', savedEvent._id);

    res.status(201).json({
      success: true,
      message: 'Événement créé avec succès',
      data: savedEvent
    });

  } catch (error) {
    console.error('Erreur création événement:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Erreur lors de la création de l\'événement'
    });
  }
};

// Récupérer tous les événements
export const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.status(200).json({
      success: true,
      data: events
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Récupérer un événement par ID
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Événement non trouvé'
      });
    }
    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Récupérer tous les impacts
export const getAllImpacts = async (req, res) => {
  try {
    const impacts = await Impact.find();
    res.status(200).json({
      success: true,
      data: impacts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Créer un impact
export const createImpact = async (req, res) => {
  try {
    const { typeImpact } = req.body;
    const impact = new Impact({ typeImpact });
    await impact.save();

    res.status(201).json({
      success: true,
      data: impact
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Associer des impacts à un événement
export const assignImpactsToEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { impacts } = req.body;

    // Delete existing impacts
    await EventImpact.deleteMany({ event: eventId });

    // Create new impacts without requiring round
    const newImpacts = await EventImpact.insertMany(
      impacts.map(impact => ({
        event: eventId,
        impact: impact.impact,
        tauxImpact: impact.tauxImpact,
        groupeN: impact.groupeN
      }))
    );

    // Get populated impacts data
    const populatedImpacts = await EventImpact.find({ event: eventId })
      .populate('impact')
      .sort('groupeN');

    res.status(200).json({
      success: true,
      message: 'Impacts assignés avec succès',
      data: populatedImpacts
    });

  } catch (error) {
    console.error('Erreur lors de l\'assignation des impacts:', error);
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Récupérer les impacts d'un événement
export const getEventImpacts = async (req, res) => {
  try {
    const { eventId } = req.params;

    // Validate eventId
    if (!eventId || !mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({
        success: false,
        message: 'ID d\'événement invalide'
      });
    }

    // Get impacts with populated data
    const impacts = await EventImpact.find({ event: eventId })
      .populate('impact')
      .sort('groupeN');

    // If no impacts found, return empty array
    if (!impacts) {
      return res.status(200).json({
        success: true,
        data: []
      });
    }

    // Format the impacts data
    const formattedImpacts = impacts.map(impact => ({
      _id: impact._id,
      impact: impact.impact,
      tauxImpact: impact.tauxImpact,
      groupeN: impact.groupeN || 0
    }));

    res.status(200).json({
      success: true,
      data: formattedImpacts
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des impacts:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Erreur lors de la récupération des impacts'
    });
  }
};

// Mettre à jour un événement
export const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { libelle, description } = req.body;

    const updateData = {
      libelle,
      description
    };

    if (req.file) {
      updateData.image = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
        filename: req.file.originalname
      };
    }

    const event = await Event.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Événement non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Supprimer un événement
export const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    // Supprimer d'abord les associations
    await EventImpact.deleteMany({ event: id });

    // Puis supprimer l'événement
    const event = await Event.findByIdAndDelete(id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Événement non trouvé'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Événement supprimé avec succès'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Assigner des rounds aux impacts
// EVENT → IMPACT → ROUND
export const assignEventRoundsToImpacts = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { impacts } = req.body;

    if (!Array.isArray(impacts)) {
      return res.status(400).json({
        success: false,
        message: 'Liste des impacts invalide'
      });
    }

    // Verify rounds
    for (const impact of impacts) {
      const round = await Round.findById(impact.roundId);
      if (!round) {
        return res.status(400).json({
          success: false,
          message: `Round ${impact.roundId} non trouvé`
        });
      }
    }

    // Remove old impacts
    await EventImpact.deleteMany({ event: eventId });

    // Create new ones
    await EventImpact.insertMany(
      impacts.map(i => ({
        event: eventId,
        impact: i.impact,
        round: i.roundId,
        tauxImpact: i.tauxImpact,
        groupeN: i.groupeN
      }))
    );

    const data = await EventImpact.find({ event: eventId })
      .populate('impact')
      .populate('round')
      .sort('groupeN');

    res.status(200).json({
      success: true,
      message: 'Rounds assignés aux impacts (événement)',
      data
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Assigner des rounds aux impacts pour un jeu spécifique
// GAME → EVENT → IMPACT → ROUND
export const assignGameRoundsToImpacts = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { impacts, gameId } = req.body;

    if (!Array.isArray(impacts) || !gameId) {
      return res.status(400).json({
        success: false,
        message: 'Données invalides'
      });
    }

    // Verify rounds
    for (const impact of impacts) {
      const round = await Round.findById(impact.roundId);
      if (!round) {
        return res.status(400).json({
          success: false,
          message: `Round ${impact.roundId} non trouvé`
        });
      }
    }

    // Remove previous assignments
    await GameEventImpact.deleteMany({
      game: gameId,
      eventImpact: { $in: impacts.map(i => i.eventImpactId) }
    });

    // Create new assignments
    await GameEventImpact.insertMany(
      impacts.map(i => ({
        game: gameId,
        eventImpact: i.eventImpactId,
        round: i.roundId
      }))
    );

    const data = await GameEventImpact.find({
      game: gameId,
      eventImpact: { $in: impacts.map(i => i.eventImpactId) }
    })
      .populate({
        path: 'eventImpact',
        populate: ['impact', 'event']
      })
      .populate('round');

    res.status(200).json({
      success: true,
      message: 'Rounds assignés aux impacts (jeu)',
      data
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Récupérer les impacts assignés pour un jeu
export const getGameEventImpacts = async (req, res) => {
  try {
    const { gameId } = req.params;

    const assignments = await GameEventImpact.find({ game: gameId })
      .populate({
        path: 'eventImpact',
        populate: [
          { path: 'impact' },
          {
            path: 'event',
            select: 'libelle description image'
          }
        ]
      })
      .populate('round');

    // Transformer les données pour inclure l'URL de l'image en base64
    const assignmentsWithImages = assignments.map(assignment => {
      const formattedAssignment = assignment.toObject();

      if (formattedAssignment.eventImpact?.event?.image?.data) {
        formattedAssignment.eventImpact.event.imageUrl =
          `data:${formattedAssignment.eventImpact.event.image.contentType};base64,${formattedAssignment.eventImpact.event.image.data}`;
      }

      return formattedAssignment;
    });

    res.status(200).json({
      success: true,
      data: assignmentsWithImages
    });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Erreur lors de la récupération des impacts'
    });
  }
};

export const assignGameEventImpacts = async (req, res) => {
  try {
    const { gameId, eventId } = req.params;
    const { impacts, config } = req.body;

    // Validate config
    if (config.frequency === 'repetitif' && (!config.repeatAfter || config.repeatAfter < 1)) {
      return res.status(400).json({
        success: false,
        message: 'Configuration de répétition invalide'
      });
    }

    if (config.visibility === 'visible' && (!config.visibleAtRound || config.visibleAtRound < 1)) {
      return res.status(400).json({
        success: false,
        message: 'Round de visibilité invalide'
      });
    }

    // Supprimer les anciennes assignations
    await GameEventImpact.deleteMany({
      game: gameId,
      eventImpact: { $in: impacts.map(i => i.eventImpactId) }
    });

    // Créer les nouvelles assignations avec config
    const newAssignments = await GameEventImpact.insertMany(
      impacts.map(impact => ({
        game: gameId,
        eventImpact: impact.eventImpactId,
        round: impact.roundId,
        config: {
          frequency: config.frequency,
          repeatAfter: config.frequency === 'repetitif' ? config.repeatAfter : null,
          visibility: config.visibility,
          visibleAtRound: config.visibility === 'visible' ? config.visibleAtRound : null
        }
      }))
    );

    const populatedAssignments = await GameEventImpact.find({
      _id: { $in: newAssignments.map(a => a._id) }
    })
      .populate({
        path: 'eventImpact',
        populate: ['impact', 'event']
      })
      .populate('round');

    res.status(200).json({
      success: true,
      message: 'Impacts assignés avec succès',
      data: populatedAssignments
    });

  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Ajouter cette fonction
export const deleteGameEventImpact = async (req, res) => {
  try {
    const { gameId, eventId } = req.params;

    // Vérification des paramètres
    if (!gameId || !eventId) {
      return res.status(400).json({
        success: false,
        message: 'gameId et eventId sont requis'
      });
    }

    console.log('Suppression pour gameId:', gameId, 'eventId:', eventId);

    // D'abord, trouvez tous les EventImpact liés à cet événement
    const eventImpacts = await EventImpact.find({ event: eventId });
    const eventImpactIds = eventImpacts.map(ei => ei._id);

    console.log('EventImpact IDs à supprimer:', eventImpactIds);

    // Supprimer les GameEventImpact qui utilisent ces EventImpact
    const result = await GameEventImpact.deleteMany({
      game: gameId,
      eventImpact: { $in: eventImpactIds }
    });

    console.log('Résultat de la suppression:', result);

    if (result.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Aucune assignation trouvée'
      });
    }

    res.status(200).json({
      success: true,
      message: `${result.deletedCount} assignations supprimées avec succès`,
      deletedCount: result.deletedCount
    });

  } catch (error) {
    console.error('Erreur lors de la suppression:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Erreur lors de la suppression des assignations'
    });
  }
};