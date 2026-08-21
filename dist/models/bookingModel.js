import mongoose from "mongoose";
// SCHEMA:
/**
 * @swagger
 * components:
 *   schemas:
 *     Booking:
 *       type: object
 *       required:
 *         - session
 *         - member
 *         - status
 *       properties:
 *         session:
 *           type: string
 *           description: ID of the class session
 *         member:
 *           type: string
 *           description: ID of the member who booked the session
 *         status:
 *           type: string
 *           description: Booking status
 *           enum:
 *             - booked
 *             - cancelled
 *       example:
 *         session: 64f1a2b3c4d5e6f789012345
 *         member: 64f1a2b3c4d5e6f789012346
 *         status: booked
 */
const bookingSchema = new mongoose.Schema({
    session: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ClassSession",
        required: true
    },
    member: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    status: {
        type: String,
        enum: ["booked", "cancelled"],
        required: true,
    }
});
const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;
//# sourceMappingURL=bookingModel.js.map