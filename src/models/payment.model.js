import { model, Schema } from 'mongoose';

const paymentSchema = new Schema({
    orderId: {
        type: Schema.Types.ObjectId,
        ref: 'Order',
        required: true
    },
    status: {
        type: String,
        enum: ['expected', 'completed', 'failed', 'cancelled'],
        default: 'expected'
    }
}, {
    timestamps: true,
    versionKey: false
});

const Payment = model('Payment', paymentSchema);
export default Payment;