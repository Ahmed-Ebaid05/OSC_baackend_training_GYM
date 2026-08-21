import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const authcMiddleware = (req: Request,res: Response,next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader)
            return res.status(401).json({message: "Authorization header is required"});
        const token = authHeader.split(" ")[1];
        if (!token)
            return res.status(401).json({message: "Token is required"});
        const JWT_SECRET = process.env.JWT_SECRET;
        if (!JWT_SECRET)
            return res.status(500).json({message: "JWT_SECRET is not configured"});
        const decoded = jwt.verify(token, JWT_SECRET);
        (req as any).user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({message: "Invalid or expired token"});
    }
};

export default authcMiddleware;