 import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    // We'll store only the date part to easily check for duplicates per day
    dayString: {
        type: String, // format: "YYYY-MM-DD"
        required: true,
    },
    status: {
        type: String,
        enum: ['Present', 'Absent', 'Half-Day'],
        default: 'Present',
    },
    checkIn: {
        type: Date,
    },
    checkOut: {
        type: Date,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Ensure a user can only have one attendance record per day
attendanceSchema.index({ user: 1, dayString: 1 }, { unique: true });

const Attendance = mongoose.model('Attendance', attendanceSchema);
export default Attendance;
