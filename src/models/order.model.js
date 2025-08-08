import { model, Schema } from 'mongoose';

const OrderSchema = new Schema({
    productId: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        // required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    clientId: {
        type: Schema.Types.ObjectId,
        ref: 'Client',
        // required: true
    },
    totalPrice: {
        type: Number,
        required: true
    }
}, {
    timestamps: true,
    versionKey: false
});

const Order = model('Order', OrderSchema);
export default Order;