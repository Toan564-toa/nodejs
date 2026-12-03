const mongoose = require("mongoose");

const connectDatabase = async () => {
    const url = process.env.MONGODB_URL;
    if (!url) {
        throw new Error("Thieu bien moi truong MONGODB_URL trong .env");
    }
    await mongoose.connect(url);
    console.log("Ket noi thanh cong co so du lieu!");
}

module.exports = connectDatabase;