import User from '../models/User.js';
import Task from '../models/Task.js';
import Attendance from '../models/Attendance.js';

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add new user
// @route   POST /api/admin/users
// @access  Private/Admin
export const adminAddUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = await User.create({
            name,
            email,
            password,
            role: role || 'user',
        });

        if (user) {
            res.status(201).json({
                _id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
export const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            await user.deleteOne();
            res.status(200).json({ message: 'User removed' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Assign task to user
// @route   POST /api/admin/tasks
// @access  Private/Admin
export const assignTask = async (req, res) => {
    try {
        const { userId, title, description, dueDate } = req.body;

        // Check if user has an active task (in-progress)
        const activeTask = await Task.findOne({ user: userId, status: 'in-progress' });

        const taskStatus = activeTask ? 'pending' : 'in-progress';

        const task = await Task.create({
            user: userId,
            title,
            description,
            dueDate,
            status: taskStatus,
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all tasks for all users
// @route   GET /api/admin/tasks
// @access  Private/Admin
export const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find({}).populate('user', 'name email').sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Admin delete any task
// @route   DELETE /api/admin/tasks/:id
// @access  Private/Admin
export const adminDeleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        await task.deleteOne();
        res.status(200).json({ message: 'Task removed by admin' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
