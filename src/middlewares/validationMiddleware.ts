import type { Request, Response, NextFunction } from "express";

export const validateRegister = (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    const { fullName, email, password, role } = req.body;

    if (!fullName || !email || !password || !role)
        return res.status(400).json({message: "All fields are required"});
    if (typeof fullName !== "string" || fullName.trim().length < 3)
        return res.status(400).json({message: "Full name must be at least 3 characters"});
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email))
        return res.status(400).json({message: "Invalid email format"});
    if (typeof password !== "string" || password.length < 8)
        return res.status(400).json({message: "Password must be at least 8 characters"});
    if (!/[A-Z]/.test(password))
        return res.status(400).json({message: "Password must contain at least one uppercase letter"});
    if (!/[a-z]/.test(password))
        return res.status(400).json({message: "Password must contain at least one lowercase letter"});
    if (!/[0-9]/.test(password))
        return res.status(400).json({message: "Password must contain at least one number"});
    if (!/[^A-Za-z0-9]/.test(password))
        return res.status(400).json({message: "Password must contain at least one special character"});
    if (!["member", "trainer"].includes(role))
        return res.status(400).json({message: "Role must be member or trainer"});
    next();
};