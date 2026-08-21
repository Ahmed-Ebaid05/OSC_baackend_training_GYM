import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/authzMiddleware.js";
import { createBooking, getMyBookings, cancelBooking } from "../controllers/bookingController.js";
const router = express.Router();
/**
 * @swagger
 * /api/bookings:
 *   post:
 *     summary: Create a new booking
 *     description: Allows a member to book a class session.
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - classSession
 *             properties:
 *               classSession:
 *                 type: string
 *                 description: ID of the class session to book
 *                 example: 64f1a2b3c4d5e6f789012345
 *     responses:
 *       201:
 *         description: Booking created successfully
 *       400:
 *         description: Invalid request or class session is full
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied. Members only.
 *       404:
 *         description: Class session not found
 */
router.post("/", authMiddleware, roleMiddleware("member"), createBooking);
/**
 * @swagger
 * /api/bookings/my:
 *   get:
 *     summary: Get my bookings
 *     description: Get all bookings made by the currently authenticated member.
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Bookings retrieved successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied. Members only.
 */
router.get("/my", authMiddleware, roleMiddleware("member"), getMyBookings);
/**
 * @swagger
 * /api/bookings/{id}/cancel:
 *   patch:
 *     summary: Cancel a booking
 *     description: Cancel an existing booking made by the authenticated member.
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Booking ID
 *         example: 64f1a2b3c4d5e6f789012345
 *     responses:
 *       200:
 *         description: Booking cancelled successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied. Members only.
 *       404:
 *         description: Booking not found
 */
router.patch("/:id/cancel", authMiddleware, roleMiddleware("member"), cancelBooking);
export default router;
//# sourceMappingURL=bookingRoutes.js.map