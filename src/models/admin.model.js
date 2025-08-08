import { model, Schema } from 'mongoose';
import roles from '../const/index.js';

const adminSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    userName: {
        type: String,
        required: true,
        unique: true
    },
    hashedPassword: {
        type: String,
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    role: {
        type: String,
        enum: [roles.SUPERADMIN, roles.ADMIN],
        default: roles.ADMIN
    },
    device: {
        type: String,
        enum: ['mobile', 'tablet', 'laptop', 'desktop', 'server'],
    }
}, {
    timestamps: true,
    versionKey: false
});

const Admin = model('Admin', adminSchema);
export default Admin;