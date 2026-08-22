import type { Request, Response } from "express";
import ClassSession from "../models/classSessionModel.js";
import Booking from "../models/bookingModel.js";

export const createSession = async (req: Request, res: Response) => {
    try {
        const { title, startTime, endTime, capacity } = req.body;
        if (!title || !startTime || !endTime || capacity === undefined)
            return res.status(400).json({message: "invalid data"});
        if (!Number.isInteger(capacity) || capacity <= 0)
            return res.status(400).json({message: "Invalid capacity"});
        const start = new Date(startTime);
        const end = new Date(endTime);
        if (isNaN(start.getTime()) || isNaN(end.getTime()))
            return res.status(400).json({message: "Invalid startTime or endTime"});
        if (start <= new Date())
            return res.status(400).json({message: "Invalid startTime"});
        if (end <= start)
            return res.status(400).json({message: "endTime must be after startTime"});
        const user = (req as any).user;
        const session = await ClassSession.create({title,trainer: user.userId,startTime: start,endTime: end,capacity});
        return res.status(201).json({message: "Class session created successfully",session});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Internal server error"});
    }
};

export const getSessions = async (req: Request, res: Response) => {
    try {
        const sessions = await ClassSession.find().populate("trainer", "fullName email");
        return res.status(200).json({count: sessions.length,sessions});
    } catch (error) {   
        return res.status(500).json({message: "Failed to get class sessions",error});
    }
};

export const getSessionById = async (req: Request,res: Response) => {
    try {
        const id = req.params.id;
        const session = await ClassSession.findById(id).populate("trainer", "fullName email");
        if (!session)
            return res.status(404).json({message: "Session not found"});
        res.status(200).json(session);
    } catch (error) {
        res.status(500).json({message: "Failed to get session"});
    }
};

export const updateSession = async (req: Request,res: Response) => {
    try {
        const user = (req as any).user;
        const { id } = req.params;
        const session = await ClassSession.findById(id);
        if (!session)
            return res.status(404).json({message: "Session not found"});
        if (session.trainer.toString() !== user.userId)
            return res.status(403).json({message: "You can only update your own sessions"});
        const { title, startTime, endTime, capacity } = req.body;
        if (capacity !== undefined && (!Number.isInteger(capacity) || capacity <= 0))
            return res.status(400).json({message: "Capacity must be a positive integer"});
        if (title !== undefined) 
            session.title = title;
        if (startTime !== undefined) 
            session.startTime = new Date(startTime);
        if (endTime !== undefined) 
            session.endTime = new Date(endTime);
        if (capacity !== undefined) 
            session.capacity = capacity;
        await session.save();
        res.status(200).json({message: "Session updated successfully",session});
    } catch (error) {
        res.status(500).json({message: "Failed to update session"});
    }
};

export const deleteSession = async (req: Request, res: Response) => {
    try {
        const user = (req as any).user;
        const id = req.params.id;
        const session = await ClassSession.findById(id);
        if (!session)
            return res.status(404).json({message: "Session not found"});
        if (session.trainer.toString() !== user.userId)
            return res.status(403).json({message: "You can only delete your own sessions"});
        await Booking.deleteMany({session: session._id});
        await ClassSession.findByIdAndDelete(session._id);
        return res.status(200).json({message: "Session and its bookings deleted successfully"});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Failed to delete session"});
    }
};

export const getMySessionBookings = async (req: Request, res: Response) => {
    try {
        const user = (req as any).user;
        const sessions = await ClassSession.find({trainer: user.userId});
        const sessionIds = sessions.map(session => session._id);
        const bookings = await Booking.find({session: { $in: sessionIds }}).populate("session").populate("member", "fullName email");
        return res.status(200).json({count: bookings.length,bookings});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Failed to get session bookings"});
    }
};

export const searchByTitle = async (req: Request, res: Response) => {
    try {
        const { title } = req.query;
        if (!title || typeof title !== "string")
            return res.status(400).json({message: "Title is required"});
        const sessions = await ClassSession.find({title: { $regex: title, $options: "i" }}).populate("trainer", "fullName email");
        return res.status(200).json({count: sessions.length, sessions});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Failed to search sessions"});
    }
};

export const searchByTrainerName = async (req: Request, res: Response) => {
    try {
        const { trainer } = req.query;
        if (!trainer || typeof trainer !== "string")
            return res.status(400).json({message: "Trainer name is required"});
        const sessions = await ClassSession.find()
            .populate({
                path: "trainer",
                match: {
                    fullName: { $regex: trainer, $options: "i" }
                },
                select: "fullName email"
            });
        const filteredSessions = sessions.filter(session => session.trainer !== null);
        return res.status(200).json({count: filteredSessions.length,sessions: filteredSessions});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Failed to search sessions by trainer"});
    }
};

export const filterByAvailability = async (req: Request, res: Response) => {
    try {
        const sessions = await ClassSession.find().populate("trainer", "fullName email");
        const availableSessions = [];
        for (const session of sessions) {
            const bookedSeats = await Booking.countDocuments({session: session._id,status: "booked"});
            const spotsRemaining = session.capacity - bookedSeats;
            if (spotsRemaining > 0)
                availableSessions.push({...session.toObject(),bookedSeats,spotsRemaining});
        }
        return res.status(200).json({count: availableSessions.length,sessions: availableSessions});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Failed to filter sessions by availability"});
    }
};