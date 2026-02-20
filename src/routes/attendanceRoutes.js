import express from 'express';
import {
    checkIn,
    checkOut,
    getMyAttendance,
    getTodayStatus
} from '../controllers/attendanceController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/check-in', checkIn);
router.post('/check-out', checkOut);
router.get('/history', getMyAttendance);
router.get('/today', getTodayStatus);

export default router;
