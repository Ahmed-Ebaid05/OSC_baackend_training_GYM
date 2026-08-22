import type { Request, Response, NextFunction } from "express";
declare const authcMiddleware: (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export default authcMiddleware;
//# sourceMappingURL=authMiddleware.d.ts.map