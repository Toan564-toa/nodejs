const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            require: [true, "Ten la bat buoc"],
            trim: true
        },
        price: {
            type: Number,
            require: [true, "Tien la bat buoc"],
            min: [0, "Tien khong duoc am"]
        },
        quantity: {
            type: Number,
            require: [true, "So luong la bat buoc"],
            min: [0, "So luong khong duoc am"]
        },
        category: {
            type: String,
            require: [true, "Danh muc la bat buoc"]
        },
        description: {
            type: String
        },
    },
    {
        timestamps: true
    }
)

module.exports = mongoose.model("Products", productSchema);