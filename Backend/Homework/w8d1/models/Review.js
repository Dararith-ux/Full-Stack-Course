import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true,
            index: true,
        },
        customerName: {
            type: String,
            required: true,
            trim: true,
        },
        customerEmail: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
            validate: {
                validator: function (v) {
                    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
                },
                message: (props) => `${props.value} is not a valid email!`,
            },
        },
        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5,
        },
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 5,
            maxlength: 100,
        },
        comment: {
            type: String,
            required: true,
            trim: true,
            minlength: 10,
            maxlength: 1000,
        },
        helpfulCount: {
            type: Number,
            default: 0,
            min: 0,
        },
        verifiedPurchase: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

reviewSchema.statics.calculateProductAverageRating = async function (
    productId
) {
    const id = new mongoose.Types.ObjectId(productId.toString());

    const results = await this.aggregate([
        {
            $match: { product: id },
        },
        {
            $group: {
                _id: "$product",
                average: { $avg: "$rating" },
                count: { $sum: 1 },
            },
        },
    ]);

    const stats = results[0];

    const rating = {
        average: stats ? Math.round(stats.average * 10) / 10 : 0,
        count: stats ? stats.count : 0,
    };

    await mongoose.model("Product").findByIdAndUpdate(id, {
        $set: { rating },
    });

    return rating;
};



const Review = mongoose.model("Review", reviewSchema);
export default Review;