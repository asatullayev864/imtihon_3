import { model, Schema } from 'mongoose';

const walletCopySchema = new Schema({
    cardNumber: {
        type: Number,
        required: true,
        unique: true
    },
    cash: {
        type: Number,
        required: true,
        default: 0
    },
    clientId: {
        type: Schema.Types.ObjectId,
        ref: 'Client',
        required: true
    },
    sallerId: {
        type: Schema.Types.ObjectId,
        ref: 'Saller',
        required: true
    }
}, {
    timestamps: true,
    versionKey: false
});

const WalletCopy = model('WalletCopy', walletCopySchema);
export default WalletCopy;