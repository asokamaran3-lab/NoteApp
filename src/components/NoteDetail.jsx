import {useState} from 'react'

export default function NoteApp() {

    const [notes, setNotes] = useState([{
        id: 1,
        title: "First Note",
        content: "This is the content of the first note."
    }])

    const [form, setForm] = useState({
        title: "",
        content: "",
    })

    const [updateForm, setUpdateForm] = useState({
        id: "",
        title: "",
        content: "",
    })



  return (
    <div className="flex flex-col items-center justify-center gap-5">
     <div className="w-1/2 flex flex-col gap-2 p-5">  
        <input className="border border-gray-300 rounded p-2"
        type="text"
        value={form.title}
        onChange={(e) => setForm({...form, title: e.target.value})}
        />
        <input className="border border-gray-300 rounded p-2"
        type="text"
        value={form.content}
        onChange={(e) => setForm({...form, content: e.target.value})}
        />
        
        <button className="bg-blue-500 text-white p-2 rounded cursor-pointer"
        onClick={() => {
        if(form.title === "" && form.content === "") return
        setNotes([...notes, {id: notes.length + 1, title: form.title.trim(), content: form.content.trim()}]);
         setForm({title: "", content: ""});}}
        >Add Note</button>


    </div> 

  {  /*Udpdate Form*/}
            {updateForm.id !== "" && (

         <div className="w-1/2 flex flex-col gap-2 p-5">  
        <input className="border border-gray-300 rounded p-2"
        type="text"
        value={updateForm.title}
        onChange={(e) => setUpdateForm({...updateForm, title: e.target.value})}
        />
        <input className="border border-gray-300 rounded p-2"
        type="text"
        value={updateForm.content}
        onChange={(e) => setUpdateForm({...updateForm, content: e.target.value})}
        />
        
        <button className="bg-blue-500 text-white p-2 rounded cursor-pointer"
        onClick={() => {
        if(updateForm.title === "" && updateForm.content === "") return
        setNotes(notes.map((n) => n.id === updateForm.id ? {...n, title: updateForm.title.trim(), content: updateForm.content.trim()} : n));
         setUpdateForm({id: "", title: "", content: ""});}}
        >Update Note</button>
        <button onClick={()=> handledelte(id)}
        >delete</button>


    </div>
            )}

        <div className='flex flex-col gap-5'>
            {notes.map((note) => (
            <div className="border border-gray-300 rounded p-5 w-full"
                key={note.id}>
                <h2 className="text-xl font-bold">{note.title}</h2>
                <p className="text-gray-600">{note.content}</p>

                <div className="flex gap-40 mt-3 ">
                <button className="bg-red-500 text-white p-2 cursor-pointer rounded-md"
                onClick={() => setNotes(notes.filter((n) => n.id !== note.id))}
                >Delete</button>
                
                <button className="bg-blue-800 text-white p-2 cursor-pointer rounded-md"
                onClick={() => {
                    setUpdateForm({
                        id: note.id,
                        title: note.title,
                        content: note.content
                    });
                }}
                >
                    Edit
                </button>

                </div>

                
            </div>

        ))}</div>
    </div>
  )
}

