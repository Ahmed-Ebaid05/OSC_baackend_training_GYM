import type { Request, Response } from "express";
export declare const createSession: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getSessions: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getSessionById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const updateSession: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const deleteSession: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getMySessionBookings: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const searchByTitle: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const searchByTrainerName: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const filterByAvailability: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=sessionController.d.ts.map