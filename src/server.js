require("dotenv").config();
const app = require("./app.js");
const connectDatabase = require("./config/database.js");

const start = async () => {
    try {
        await connectDatabase();
        const port = process.env.PORT || 3000;
        app.listen(port, ()=> {
            console.log(`Server dang chay tai http://localhost:${port}`)
        })
    } catch (error) {
        console.log("Khong the khoi dong server: ", error.message);
        process.exit(1);
    }
}

start();