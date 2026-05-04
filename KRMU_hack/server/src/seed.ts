import { configDotenv } from 'dotenv';

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js';
import Organization from './models/Organization.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI ?? "";

async function seed() {
    if (!MONGODB_URI) {
        console.error(' MONGODB_URI is not defined in .env');
        process.exit(1);
    }

    try {
        await mongoose.connect(MONGODB_URI);
        console.log(' Connected to MongoDB');

        // Check if organization exists
        let org = await Organization.findOne({ name: 'SafeDesk Demo Org' });
        if (!org) {
            org = await Organization.create({
                _id: new mongoose.Types.ObjectId('699713343fa8cb7b87f1efa7'),
                name: 'SafeDesk Demo Org',
                domain: 'safedesk.com',
            });
            console.log(' Created Organization:', org.name);
        } else {
            console.log('ℹm Organization already exists:', org.name);
        }

        // Check if admin exists
        const adminEmail = 'admin@safedesk.com';
        let admin = await User.findOne({ email: adminEmail });
        if (!admin) {
            const hashedPassword = await bcrypt.hash('admin123', 12);
            admin = await User.create({
                email: adminEmail,
                passwordHash: hashedPassword,
                role: 'admin',
                organizationId: org._id,
                displayName: 'System Admin',
            });
            console.log(' Created Admin User:', admin.email);
        } else {
            console.log('ℹAdmin User already exists:', admin.email);
        }

        // Check if DSW member exists
        const dswEmail = 'dsw@safedesk.com';
        let dsw = await User.findOne({ email: dswEmail });
        if (!dsw) {
            const hashedPassword = await bcrypt.hash('dsw123', 12);
            dsw = await User.create({
                email: dswEmail,
                passwordHash: hashedPassword,
                role: 'dsw',
                organizationId: org._id,
                displayName: 'DSW Chairperson',
            });
            console.log('Created DSW User:', dsw.email);
        } else {
            console.log('ℹ DSW User already exists:', dsw.email);
        }

        console.log('\n Seeding complete!');
        console.log('Admin Login: admin@safedesk.com / admin123');
        console.log('DSW Login:   dsw@safedesk.com   / dsw123');

        process.exit(0);
    } catch (err) {
        console.error(' Seeding failed:', err);
        process.exit(1);
    }
}

seed();
