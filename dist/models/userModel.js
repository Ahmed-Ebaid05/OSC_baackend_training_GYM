import mongoose from "mongoose";
// SCHEMA:
/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - fullName
 *         - email
 *         - password
 *         - role
 *       properties:
 *         fullName:
 *           type: string
 *           description: Full name of the user
 *         email:
 *           type: string
 *           format: email
 *           description: User email address
 *         password:
 *           type: string
 *           format: password
 *           description: User password
 *         role:
 *           type: string
 *           enum:
 *             - member
 *             - trainer
 *           description: User role
 *       example:
 *         fullName: Ahmed Ebaid
 *         email: ahmed@example.com
 *         password: Password123!
 *         role: member
 */
const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["member", "trainer"],
        required: true,
    }
});
const User = mongoose.model("User", userSchema);
export default User;
//# sourceMappingURL=userModel.js.map