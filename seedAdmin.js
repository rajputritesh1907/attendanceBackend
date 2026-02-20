import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const seedAdmin = async () => {
    console.log('Starting seed process...');
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error('MONGODB_URI is not defined in .env');
        }
        console.log('Connecting to:', process.env.MONGODB_URI.substring(0, 20) + '...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        const adminEmail = 'admin@ritesh.com';
        const existingAdmin = await User.findOne({ email: adminEmail });

        if (existingAdmin) {
            console.log('Admin already exists. Updating role to admin...');
            existingAdmin.role = 'admin';
            // We can't easily update password here without hashing it correctly
            // but we can just delete and recreate to be sure of the password
            await User.deleteOne({ email: adminEmail });
        }

        const admin = await User.create({
            name: 'System Admin',
            email: adminEmail,
            password: 'admin@123',
            role: 'admin'
        });

        console.log('Admin user created successfully!');
        console.log('Email: admin@ritesh.com');
        console.log('Password: admin@123');

        process.exit();
    } catch (error) {
        console.error('Error seeding admin:', error);
        process.exit(1);
    }
};

seedAdmin();
