import type { Request, Response, NextFunction } from "express";
declare const authzMiddleware: (role: "member" | "trainer") => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export default authzMiddleware;
//# sourceMappingURL=authzMiddleware.d.ts.map