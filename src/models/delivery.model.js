import { Schema, model } from 'mongoose';

const deliverySchema = new Schema({
    orderId: {
        type: Schema.Types.ObjectId,
        ref: 'Order',
        // required: true
    },
    address: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true
});

const Delivery = model('Delivery', deliverySchema);
export default Delivery;