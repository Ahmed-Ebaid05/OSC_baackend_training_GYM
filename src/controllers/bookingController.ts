import type { Request, Response } from "express";
import Booking from "../models/bookingModel.js";
import ClassSession from "../models/classSessionModel.js";

export const createBooking = async (req: Request, res: Response) => {
    try {
        const { session } = req.body;
        if (!session)
            return res.status(400).json({message: "Session ID is required"});
        const user = (req as any).user;
        const classSession = await ClassSession.findById(session);
        if (!classSession)
            return res.status(404).json({message: "Class session not found"});
        const existingBooking = await Booking.findOne({session,member: user.userId,status: "booked"});
        if (existingBooking)
            return res.status(400).json({message: "You already booked this session"});
        const bookedSeats = await Booking.countDocuments({session,status: "booked"});
        if (bookedSeats >= classSession.capacity)
            return res.status(400).json({message: "This session is full"});
        const booking = await Booking.create({session,member: user.userId,status: "booked"});
        return res.status(201).json({message: "Booking created successfully",booking});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Failed to create booking"});
    }
};

export const getMyBookings = async (req: Request, res: Response) => {
    try {
        const user = (req as any).user;
        const bookings = await Booking.find({member: user.userId}).populate("session").populate("member", "fullName email");
        return res.status(200).json({count: bookings.length,bookings});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Failed to get bookings"});
    }
};

export const cancelBooking = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = (req as any).user;
        const booking = await Booking.findById(id);
        if (!booking)
            return res.status(404).json({message: "Booking not found"});
        if (booking.member.toString() !== user.userId)
            return res.status(403).json({message: "You can only cancel your own booking"});
        if (booking.status === "cancelled")
            return res.status(400).json({message: "Booking is already cancelled"});
        booking.status = "cancelled";
        await booking.save();
        return res.status(200).json({message: "Booking cancelled successfully",booking});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Failed to cancel booking"});
    }
};

