import { model, Schema } from 'mongoose';
import roles from "../const/index.js";

const sallerSchema = new Schema({
    fullName: {
        type: String,
        required: true,
        trim: true,
    },
    phoneNumber: {
        type: String,
        required: true,
        unique: true
    },
    hashedPassword: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        sparse: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    role: {
        type: String,
        enum: [roles.SALLER],
        default: roles.SALLER,
    },
    wallet: {
        type: Number,
        required: true
    },
    device: {
        type: String,
        enum: ['mobile', 'tablet', 'laptop', 'desktop', 'server']
    },
}, {
    timestamps: true
});

const Saller = model('Saller', sallerSchema);
export default Saller;