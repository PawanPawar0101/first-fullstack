require("dotenv").config();
const app = require('./src/app.js');
const connectToDb = require('./src/config/database.js')
connectToDb();
const PORT = 3000;
app.listen(PORT , ()=>{
  console.log(`your server is running at http://localhost:${PORT}`)
})