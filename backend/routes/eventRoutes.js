import express from 'express';
import multer from 'multer';

import {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  createImpact,
  getAllImpacts,
  assignImpactsToEvent,
  getEventImpacts,
  assignEventRoundsToImpacts,
  assignGameRoundsToImpacts,
  getGameEventImpacts,
  deleteGameEventImpact
} from  '../controllers/SuperAdmin/eventConttroller.js';

const router = express.Router();

/* =========================
   MULTER CONFIG
========================= */

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Le fichier doit être une image'));
  }
});

/* =========================
   EVENTS
   Base path: /api/events
========================= */

router.post('/', upload.single('image'), createEvent);
router.get('/', getAllEvents);
router.get('/:id', getEventById);
router.put('/:id', upload.single('image'), updateEvent);
router.delete('/:id', deleteEvent);

/* =========================
   IMPACTS (global)
========================= */

router.post('/impacts', createImpact);
router.get('/impacts', getAllImpacts);

/* =========================
   EVENT ↔ IMPACT
========================= */

router.post('/:eventId/impacts', assignImpactsToEvent);
router.get('/:eventId/impacts', getEventImpacts);

/* =========================
   EVENT ↔ ROUND
========================= */

router.post(
  '/:eventId/impacts/rounds',
  assignEventRoundsToImpacts
);

/* =========================
   GAME ↔ EVENT ↔ IMPACT ↔ ROUND
========================= */

router.post(
  '/games/:gameId/events/:eventId/impacts/rounds',
  assignGameRoundsToImpacts
);

router.get(
  '/games/:gameId/event-impacts',
  getGameEventImpacts
);

router.delete(
  '/games/:gameId/events/:eventId/assignments',
  deleteGameEventImpact
);

export default router;
