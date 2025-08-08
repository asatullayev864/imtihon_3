import { Schema, model } from 'mongoose';

const productSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    quantity: {
        type: Number,
        required: true,
        min: 0
    },
    categoryId: {
        type: Schema.Types.ObjectId,
        ref: 'Category',
        // required: true
    },
    clientId: {
        type: Schema.Types.ObjectId,
        ref: 'Client',
        // required: true
    },
    images: {
        type: [String],
        default: []
    }
}, {
    timestamps: true
});

const Product = model('Product', productSchema);
export default Product;
