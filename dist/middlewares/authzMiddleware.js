const authzMiddleware = (role) => {
    return (req, res, next) => {
        const user = req.user;
        if (!user)
            return res.status(401).json({ message: "Unauthorized" });
        if (user.role !== role)
            return res.status(403).json({ message: "Access denied" });
        next();
    };
};
export default authzMiddleware;
//# sourceMappingURL=authzMiddleware.js.map