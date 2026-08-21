import type { Request, Response, NextFunction } from "express";

const authzMiddleware = (role: "member" | "trainer") => {
    return (req: Request, res: Response, next: NextFunction) => {
        const user = (req as any).user;
        if (!user)
            return res.status(401).json({message: "Unauthorized"});
        if (user.role !== role)
            return res.status(403).json({message: "Access denied"});
        next();
    };
};

export default authzMiddleware;