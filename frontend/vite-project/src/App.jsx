import React, { useState, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [notes, setNotes] = useState([])
  const fetchNotes = () => {
  axios.get('http://localhost:3000/notes')
    .then((res) => {
      setNotes(res.data.notes);
    });
  };
    useEffect(() => {
      fetchNotes();
  },[])
  function onSubmitresult(e){
    e.preventDefault();
    const {title,description} = e.target.elements;
    console.log(title.value,description.value);
    axios.post('http://localhost:3000/notes',{
      title:title.value,
      description:description.value
    }).then(()=>{
      fetchNotes();
      e.target.reset;
    })
    .catch((err) => {
      console.log(err);
    })

  }
  function forDelete(id){
     axios.delete(`http://localhost:3000/notes/${id}`)
     .then((res)=>{
      console.log(res.data.notes)
      fetchNotes()
     })
     .catch((err)=>{
      console.log(err)
     })

  }
  // function forUpdate(id){

  // }
  return (
    <>
      <form className='notecreateform' onSubmit={onSubmitresult}>
        <input type='text' name='title' placeholder='Enter the Title'/>
        <input type='text' name='description' placeholder='Enter the description'/>
        <button>create note</button>

      </form>
      <div className="notes">
        {notes.map((note, index) => {
          return (
            <div className="note" key={index}>
              <h1>{note.title}</h1>
              <p>{note.description}</p>
              <button onClick={()=>{forDelete(note._id)}}>delete</button>
            </div>
          );
        })}
      </div>
    </>
  );
};
export default App
