import { model, Schema } from 'mongoose';
import roles from '../const/index.js';

const clientSchema = new Schema({
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    phoneNumber: {
        type: Number,
        required: true,
        unique: true
    },
    hashedPassword: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    role: {
        type: String,
        enum: [roles.CLIENT],
        default: roles.CLIENT
    },
    device: {
        type: String,
        enum: ['mobile', 'tablet', 'laptop', 'desktop'],
        required: true
    }
}, {
    timestamps: true,
    versionKey: false
});

const Client = model('Client', clientSchema);
export default Client;