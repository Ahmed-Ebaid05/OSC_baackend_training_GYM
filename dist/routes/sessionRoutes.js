import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/authzMiddleware.js";
import { createSession, getSessions, getSessionById, updateSession, deleteSession, searchByTitle, getMySessionBookings, searchByTrainerName, filterByAvailability } from "../controllers/sessionController.js";
const router = express.Router();
/**
 * @swagger
 * /api/sessions:
 *   get:
 *     tags:
 *       - Class Sessions
 *     summary: Get all class sessions
 *     responses:
 *       200:
 *         description: List of all class sessions
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                 sessions:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/ClassSession'
 *       500:
 *         description: Some server error!
 */
router.get("/", getSessions);
/**
 * @swagger
 * /api/sessions/search/title:
 *   get:
 *     tags:
 *       - Class Sessions
 *     summary: Search sessions by title
 *     parameters:
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         required: true
 *         description: Class title to search for
 *     responses:
 *       200:
 *         description: Matching class sessions
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                 sessions:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/ClassSession'
 *       400:
 *         description: Title is required
 *       500:
 *         description: Some server error!
 */
router.get("/search/title", searchByTitle);
/**
 * @swagger
 * /api/sessions/search/trainer:
 *   get:
 *     tags:
 *       - Class Sessions
 *     summary: Search sessions by trainer name
 *     parameters:
 *       - in: query
 *         name: trainer
 *         schema:
 *           type: string
 *         required: true
 *         description: Trainer name to search for
 *     responses:
 *       200:
 *         description: Matching class sessions
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                 sessions:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/ClassSession'
 *       400:
 *         description: Trainer name is required
 *       500:
 *         description: Some server error!
 */
router.get("/search/trainer", searchByTrainerName);
/**
 * @swagger
 * /api/sessions/search/availability:
 *   get:
 *     tags:
 *       - Class Sessions
 *     summary: Get sessions with available spots
 *     responses:
 *       200:
 *         description: Class sessions that still have available spots
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                 sessions:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/ClassSession'
 *       500:
 *         description: Some server error!
 */
router.get("/search/availability", filterByAvailability);
/**
 * @swagger
 * /api/sessions/my-bookings:
 *   get:
 *     tags:
 *       - Class Sessions
 *     summary: Get bookings for trainer's own sessions
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Bookings for sessions owned by the authenticated trainer
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                 bookings:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Booking'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied. Trainers only.
 *       500:
 *         description: Some server error!
 */
router.get("/my-bookings", authMiddleware, roleMiddleware("trainer"), getMySessionBookings);
/**
 * @swagger
 * /api/sessions/{id}:
 *   get:
 *     tags:
 *       - Class Sessions
 *     summary: Get a class session by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the class session
 *     responses:
 *       200:
 *         description: Class session retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ClassSession'
 *       404:
 *         description: Session not found
 *       500:
 *         description: Some server error!
 */
router.get("/:id", getSessionById);
/**
 * @swagger
 * /api/sessions:
 *   post:
 *     tags:
 *       - Class Sessions
 *     summary: Create a new class session
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ClassSession'
 *     responses:
 *       201:
 *         description: Class session created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ClassSession'
 *       400:
 *         description: Invalid session data
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied. Trainers only.
 *       500:
 *         description: Some server error!
 */
router.post("/", authMiddleware, roleMiddleware("trainer"), createSession);
/**
 * @swagger
 * /api/sessions/{id}:
 *   put:
 *     tags:
 *       - Class Sessions
 *     summary: Update a class session
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the class session
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ClassSession'
 *     responses:
 *       200:
 *         description: Session updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ClassSession'
 *       400:
 *         description: Invalid session data
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied. Trainers only or not the session owner.
 *       404:
 *         description: Session not found
 *       500:
 *         description: Some server error!
 */
router.put("/:id", authMiddleware, roleMiddleware("trainer"), updateSession);
/**
 * @swagger
 * /api/sessions/{id}:
 *   delete:
 *     tags:
 *       - Class Sessions
 *     summary: Delete a class session
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the class session
 *     responses:
 *       200:
 *         description: Session deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied. Trainers only or not the session owner.
 *       404:
 *         description: Session not found
 *       500:
 *         description: Some server error!
 */
router.delete("/:id", authMiddleware, roleMiddleware("trainer"), deleteSession);
export default router;
//# sourceMappingURL=sessionRoutes.js.map