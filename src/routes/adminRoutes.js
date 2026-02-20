import express from 'express';
import {
    getAllUsers,
    adminAddUser,
    deleteUser,
    assignTask,
    getAllTasks,
    adminDeleteTask,
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.route('/users')
    .get(protect, admin, getAllUsers)
    .post(protect, admin, adminAddUser);

router.route('/users/:id')
    .delete(protect, admin, deleteUser);

router.route('/tasks')
    .get(protect, admin, getAllTasks)
    .post(protect, admin, assignTask);

router.route('/tasks/:id')
    .delete(protect, admin, adminDeleteTask);

export default router;
