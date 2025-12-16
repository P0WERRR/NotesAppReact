import { useState,useEffect } from 'react'


function App() {
  const [notes,setNotes] = useState([]);
  const [noteTitle,setNoteTitle] = useState('');
  const [noteData,setNoteData] = useState('');
  const [editNoteTitle,setEditNoteTitle] = useState('');
  const [editNoteData,setEditNoteData] = useState('')
  const [filter,setFilter] = useState(false);
  const [filterData,setFilterData] = useState('');


  const handleAdd = () => {
    if(!noteTitle)return;
    const newItem = { title: noteTitle , data: noteData, id: Date.now(), edit: false };
    setNotes(  [...notes, newItem] )
    setNoteData('')
    setNoteTitle('')
    
    
  }

  const handleDelete = (id) => {
    setNotes(notes.filter(note => note.id !== id))
  }

  const handleEditStart = (item) => {
    setNotes(notes.map(note => note.id == item.id ? {...note,edit:true}:note))
    setEditNoteTitle(item.title)
    setEditNoteData(item.data)
  }
  const handleEditSave = (id) => {
    if(!editNoteData || !editNoteTitle) return;
    setNotes(notes.map(note => note.id == id? {...note,title:editNoteTitle,data:editNoteData,edit:false}:note))
  }
  const handleEditCancel = (id) => {
      setNotes(notes.map(note => note.id == id ? {...note,edit:false}:note))
  }

  const handleFilter = () => {
      if(!setFilterData) return;
      setFilter(true);
      
      
  }

  useEffect(() => {
    const note = JSON.parse(localStorage.getItem("notes"));

    if(note && note.length){
      setNotes(note);
    }
  }, [])
  useEffect(() => {
    localStorage.setItem("notes",JSON.stringify(notes))
  }, [notes])
  

  return (
    <>
      <div className='bg-gray-300 w-full min-h-screen flex flex-col items-center'>
          <div className='w-[60%] flex mt-10'>
            <input onChange={(e)=>setFilterData(e.target.value)} value={filterData} className='w-full py-2 px-3 bg-white rounded-l-lg ' type="text" placeholder='Search Notes' />
            <button onClick={handleFilter} className='py-2 px-3 rounded-r-lg bg-gray-600 text-white'>Search</button>
          </div>
          <div className='w-5/6  bg-white my-10 rounded-lg p-10 flex flex-col  gap-10 shadow-2xl '>  {/*  Title Input &  Note Input */}
              <div className='flex flex-col gap-10'>
                <input onChange={(e) => setNoteTitle(e.target.value)} value={noteTitle} type="text" placeholder='Title...' className='h-10 text-2xl outline-none'/>
                <input onChange={(e) => setNoteData(e.target.value)} value={noteData} type="text" placeholder='Take a note...(optional)' className='outline-none'/>
              </div>
              <div className='flex justify-center'>
                <button onClick={handleAdd} className='py-2 px-3 bg-amber-500 rounded-lg font-bold text-white'>Add</button>
              </div>
          </div>
          <div className='w-[60%] flex justify-end '>
            <button onClick={()=> setFilter(false)} className='bg-white rounded-lg p-1'>❌</button>

          </div>
          {                                                                                 /* items */ 


            filter?
            notes.map((note) => {

              
              if(note.title.includes(filterData)) {
                return(
                  <>
                  <div key={note.id} className='w-4/6  bg-white my-10 rounded-lg p-10 flex flex-col  gap-10 shadow-2xl '>
                    <h2 className='text-2xl font-bold'>{note.title}</h2>
                    <p>{note.data}</p>
                    <div className='flex justify-end gap-2'>
                      <button className='bg-blue-400 py-1 px-2 rounded-lg text-white' onClick={()=>handleEditStart(note)}>Edit</button>
                      <button className='bg-red-500 py-1 px-2 rounded-lg text-white' onClick={()=>handleDelete(note.id)}>Delete</button>
                    </div>
                  </div>
                  </>
                )
              }
              
            }

            )
  
            :
            notes.map((note) => (

              note.edit?
              <div key={note.id} className='w-4/6  bg-white my-10 rounded-lg p-10 flex flex-col  gap-10 shadow-2xl '>
                <input onChange={(e) => setEditNoteTitle(e.target.value)} className='text-2xl font-bold outline-none' type="text" value={editNoteTitle} />
                <input onChange={(e) => setEditNoteData(e.target.value)} type="text" value={editNoteData} /> 
                <div className='flex justify-end gap-2'>
                  <button className='bg-blue-400 py-1 px-2 rounded-lg text-white' onClick={()=>handleEditSave(note.id)}>Save</button>
                  <button className='bg-red-500 py-1 px-2 rounded-lg text-white' onClick={()=>handleEditCancel(note.id)}>Cancel</button>
                </div>
              </div>
              :
              <div key={note.id} className='w-4/6  bg-white my-10 rounded-lg p-10 flex flex-col  gap-10 shadow-2xl '>
                <h2 className='text-2xl font-bold'>{note.title}</h2>
                <p>{note.data}</p>
                <div className='flex justify-end gap-2'>
                  <button className='bg-blue-400 py-1 px-2 rounded-lg text-white' onClick={()=>handleEditStart(note)}>Edit</button>
                  <button className='bg-red-500 py-1 px-2 rounded-lg text-white' onClick={()=>handleDelete(note.id)}>Delete</button>
                </div>
              </div>
            ))
          }
      </div>
    </>
  )
}

export default App
