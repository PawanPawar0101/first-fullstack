const express = require('express')
const notemodel = require('./model/notes.model.js');

const cors = require('cors')
const app = express();
app.use(cors())
app.use(express.json());
app.use(express.static('./public'))//it is a middle-ware to run frontend in backend
const notes = []
app.post('/notes',async (req , res)=>{
  const {title,description} = req.body;
  const note = await notemodel.create({title,description})
  try{
    res.status(201).json({
      message : " note created successfully",
      notes: note
    })
  }
  catch (err) {
  throw new Error(err.message);
}
})
app.get('/notes',async(req,res,next)=>{
  
  try{
    const notes = await notemodel.find();
    res.status(200).json({
      message :  "Notes fetched successfully ✅" ,
      notes: notes
  })}
  catch (err) {
    next(err); // ✅ now it works
  }
})
app.delete('/notes/:id',async(req,res,next)=>{
  try{
    const id = req.params.id;
    const deleteNote = await notemodel.findByIdAndDelete(id);
    if(!deleteNote){
      return res.status(404).json({
        message:"note not found"
      })
    }
    res.status(200).json({
      message:"note deleted successfully",
  })}catch(err){
    next(err)
  }
})

app.patch('/notes/:id',async(req,res,next)=>{
  try{
    const id = req.params.id;
    const updatedNote  = await notemodel.findByIdAndUpdate(id,req.body,{new:true})
    if(!updatedNote ){
      return res.status(404).json({
        message: "not found by id"
      });
    }
    res.status(200).json({
      message:"update successfully",
      notes: updatedNote 
    })
  }catch(err){
    next(err);
  }

})
const path = require('path');
//app.use is a middle ware used for given html file when the path or route is not available
app.use('*name',(req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});



module.exports = app