const mongoose = require('mongoose')
//creating schema
const noteSchema = new mongoose.Schema({
  title : String,
  description : String,
})
//creating module
const newModel = mongoose.model("notes", noteSchema)
module.exports = newModel;