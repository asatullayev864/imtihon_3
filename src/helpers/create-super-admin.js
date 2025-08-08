import Admin from '../models/admin.model.js';

import crypto from '../utils/Crypto.js';

import { connectDB } from '../db/index.js';
import { disconnect } from 'mongoose';

import config from '../config/index.js';
import roles from '../const/index.js';

(async function () {
    try {
        await connectDB();

        const hashed_Password = await crypto.encrypt(config.SUPERADMIN.PASSWORD);

        await Admin.create({
            userName: config.SUPERADMIN.NAME,
            email: config.SUPERADMIN.EMAIL,
            hashedPassword: hashed_Password,
            role: roles.SUPERADMIN,
            device: 'server'
        });

        console.log(`Super admin success created`);

        await disconnect();
    } catch (error) {
        console.log(`Error on creating super admin`, error);
    }
}());