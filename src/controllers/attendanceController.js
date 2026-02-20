import Attendance from '../models/Attendance.js';

// @desc    Check-in
// @route   POST /api/attendance/check-in
// @access  Private
export const checkIn = async (req, res) => {
    try {
        const today = new Date();
        const dayString = today.toISOString().split('T')[0];

        // Check if attendance already exists for today
        const existingAttendance = await Attendance.findOne({
            user: req.user.id,
            dayString,
        });

        if (existingAttendance) {
            return res.status(400).json({ message: 'Already checked in for today' });
        }

        const attendance = await Attendance.create({
            user: req.user.id,
            date: today,
            dayString,
            checkIn: today,
            status: 'Present'
        });

        res.status(201).json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Check-out
// @route   POST /api/attendance/check-out
// @access  Private
export const checkOut = async (req, res) => {
    try {
        const today = new Date();
        const dayString = today.toISOString().split('T')[0];

        const attendance = await Attendance.findOne({
            user: req.user.id,
            dayString,
        });

        if (!attendance) {
            return res.status(404).json({ message: 'Attendance record not found for today' });
        }

        if (attendance.checkOut) {
            return res.status(400).json({ message: 'Already checked out for today' });
        }

        attendance.checkOut = today;
        await attendance.save();

        res.status(200).json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user attendance history
// @route   GET /api/attendance
// @access  Private
export const getMyAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find({ user: req.user.id }).sort({ date: -1 });
        res.status(200).json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get today's attendance status
// @route   GET /api/attendance/today
// @access  Private
export const getTodayStatus = async (req, res) => {
    try {
        const dayString = new Date().toISOString().split('T')[0];
        const attendance = await Attendance.findOne({
            user: req.user.id,
            dayString,
        });
        res.status(200).json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
