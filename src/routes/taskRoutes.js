import express from 'express';
import { getTasks, updateTask, deleteTask } from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
    .get(getTasks);

router.route('/:id')
    .put(updateTask)
    .delete(deleteTask);

export default router;
