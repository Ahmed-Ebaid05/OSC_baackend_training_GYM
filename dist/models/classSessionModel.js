import mongoose from "mongoose";
// SCHEMA:
/**
 * @swagger
 * components:
 *   schemas:
 *     ClassSession:
 *       type: object
 *       required:
 *         - title
 *         - trainer
 *         - startTime
 *         - endTime
 *         - capacity
 *       properties:
 *         title:
 *           type: string
 *           description: Name of the gym class session
 *         trainer:
 *           type: string
 *           description: ID of the trainer who owns the session
 *         startTime:
 *           type: string
 *           format: date-time
 *           description: Start date and time of the session
 *         endTime:
 *           type: string
 *           format: date-time
 *           description: End date and time of the session
 *         capacity:
 *           type: integer
 *           description: Maximum number of members allowed in the session
 *       example:
 *         title: Morning Yoga
 *         trainer: 64f1a2b3c4d5e6f789012345
 *         startTime: "2026-08-21T10:00:00.000Z"
 *         endTime: "2026-08-21T11:00:00.000Z"
 *         capacity: 20
 */
const classSessionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    trainer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    startTime: {
        type: Date,
        required: true,
    },
    endTime: {
        type: Date,
        required: true,
    },
    capacity: {
        type: Number,
        required: true,
    },
});
const ClassSession = mongoose.model("ClassSession", classSessionSchema);
export default ClassSession;
//# sourceMappingURL=classSessionModel.js.map