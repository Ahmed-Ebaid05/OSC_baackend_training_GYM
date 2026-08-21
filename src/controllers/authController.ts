import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from '../models/userModel.js';

export const register = async (req: Request, res: Response) => {
    try {
        const { fullName, email, password, role } = req.body;
        if (!fullName || !email || !password)
            return res.status(400).json({message: "invalid data"});
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({message: "Email already exists"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({fullName,email,password: hashedPassword,role: role || "member"});
        return res.status(201).json({
            message: "User registered successfully",
            user: {id: user._id,fullName: user.fullName,email: user.email,role: user.role}
        });
    } catch (error) {
        return res.status(500).json({message: "Internal server error"});
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(400).json({message: "Email and password are required"});
        const user = await User.findOne({ email });
        if (!user)
            return res.status(401).json({message: "Invalid email or password"});
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch)
            return res.status(401).json({message: "Invalid email or password"});
        const JWT_SECRET = process.env.JWT_SECRET;
        if (!JWT_SECRET)
            return res.status(500).json({message: "JWT_SECRET is not configured"});
        const token = jwt.sign(
            {userId: user._id,role: user.role},
            JWT_SECRET,
            {expiresIn: "1d"}
        );

        res.cookie("token", token, {httpOnly: true,secure: process.env.NODE_ENV === "production",sameSite: "lax",maxAge: 24 * 60 * 60 * 1000});
        return res.status(200).json({
            message: "Login successful",
            user: {id: user._id,fullName: user.fullName,email: user.email,role: user.role}
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Internal server error"});
    }
};