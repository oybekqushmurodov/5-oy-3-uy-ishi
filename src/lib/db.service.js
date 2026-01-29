const { default: mongoose } = require("mongoose")

async function dbConnection() {
    try {
        await mongoose.connect(process.env.DB_URI);
        console.log('Db succesfully connected');
        
        
    } catch (err) {

        throw new Error(`Db connection failed`)
    }
}
module.exports = {dbConnection}