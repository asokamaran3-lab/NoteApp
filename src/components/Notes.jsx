
// import {useState} from "react"

// export default function NoteApp() {

//     const[notes, setNotes] = useState([{id: 1, title: "Shopping", content: "Buying clothes"}])

//     const[form, setForm] = useState({title: "", content: ""})

//     const [updateForm, setUpdateForm] =useState({
//         id: "",
//         title: "",
//         content: ""
//     })

//     function handleAdd()  {
//              setNotes([...notes, {id: notes.length +1, title: form.title.trim(), content: form.content.trim()}])
//              setForm({title: "", content: ""})}
    
//     function handleDelete(id) {
//         setNotes(notes.filter((item) => item.id !== id))
//     }
    

//     return(
//         <div className="container flex flex-col gap-6">
//             <div className="flex flex-col items-center mt-10 border border-gray-800 w-1/2 py-3 px-3 mx-auto">
//                 <label htmlFor="title">Title</label>
//                 <input className="border border-amber-400"
//                  type="text" 
//                  id="title"
//                  value={form.title}
//                  onChange={(e) => setForm({...form, title: e.target.value})}
//                  />
                
//                 <label htmlFor="content">Content</label>
//                 <input className="border border-amber-400 m"
//                 type="text" 
//                 id="content"
//                 value={form.content}
//                 onChange={(e) => setForm({...form, content: e.target.value})}


//                 />

//                 <button className="border border-amber-500 mt-5 py-3 px-3 bg-blue-800 text-white rounded-md cursor-pointer"
                
//                    onClick={handleAdd}

//                 >Add Note</button>
//             </div>

//             {/* update form */}
//         {updateForm.id !== "" && (
//              <div className="flex flex-col items-center mt-10 border border-gray-800 w-1/2 py-3 px-3 mx-auto">
//                 <label htmlFor="title">Title</label>
//                 <input className="border border-amber-400"
//                  type="text" 
//                  id="title"
//                  value={updateForm.title}
//                  onChange={(e) => setUpdateForm({...updateForm, title: e.target.value})}
//                  />
                
//                 <label htmlFor="content">Content</label>
//                 <input className="border border-amber-400 m"
//                 type="text" 
//                 id="content"
//                 value={updateForm.content}
//                 onChange={(e) => setUpdateForm({...updateForm, content: e.target.value})}


//                 />

//                 <button
//   onClick={() => {
//     setNotes((currentNotes) =>
//       currentNotes.map((note) =>
//         note.id === updateForm.id
//           ? {
//               ...note,
//               title: updateForm.title.trim(),
//               content: updateForm.content.trim(),
//             }
//           : note
//       )
//     );

//     setUpdateForm({ id: "", title: "", content: "" });
//   }}
// >
//   Update Note
// </button>
//             </div>
// )}
       

            
//             {/* displaying it */}
//             {notes.map((note) => (
//                 <div className="flex flex-col items-center border border-green-800 w-1/2 mx-auto">
//                     <h2 className="font-bold">{note.title}</h2>
//                     <p>{note.content}</p>

//                     <div className="flex flex-row gap-3">
//                         <button className="bg-red-700 text-white py-2 px-2 mb-2 mt-2 rounded-md cursor-pointer"
//                         onClick={() => handleDelete(note.id)}>Delete</button>

//                         <button className="bg-green-700 text-white py-2 px-2 mb-2 mt-2 rounded-md cursor-pointer"
//                        onClick={()=> {setUpdateForm({
//                         id: note.id,
//                         title: note.title,
//                         content: note.content
//                        })}}
//                        >Edit</button>
//                     </div>
//                 </div>
            
//             ))}
//       </div>
//     )}
  

