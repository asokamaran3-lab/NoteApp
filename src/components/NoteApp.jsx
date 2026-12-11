import {useState} from 'react'

export default function NoteApp() {
const [notes, setNotes] = useState([]);

const [form, setForm] = useState({
  title: "",
  content: "",
});

const [updateForm, setUpdateForm] = useState({
  id: "",
  title: "",
  content: "",
});

	// Add Notes
	const handleAdd = () => {
  if (!form.title.trim() && !form.content.trim()) return;

  setNotes((prevNotes) => [
    ...prevNotes,
    { id: notes.length +1, ...form },
  ]);
  setForm({ title: "", content: "" });
};

const handleDelete = (id) => {
  setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
};

const handleEdit = (note) => {
  setUpdateForm({
    id: note.id,
    title: note.title,
    content: note.content,
  });
};

const handleUpdate = () => {
  setNotes((prevNotes) =>
    prevNotes.map((note) =>
      note.id === updateForm.id
        ? { ...note, title: updateForm.title, content: updateForm.content }
        : note
    )
  );

  setUpdateForm({ id: "", title: "", content: "" });
};
	
  return (
	<div>

	<div className='flex flex-col gap-2 py-3 px-3 border border-green-700'>
		<label className='font-bold'
		 htmlFor="title">Title</label>
		<input className='border border-amber-500 py-3 px-3'
		type="text"
		id='title'
		value={form.title}
		onChange={(e) => setForm({ ...form, title: e.target.value })}
		/>
		
		<label className='font-bold'
		 htmlFor="content">Content</label>
		<textarea className='border border-amber-500 py-3 px-3'
		id='content'
		value={form.content}
		onChange={(e) => setForm({ ...form, content: e.target.value })}
		/>

		<button className='cursor-pointer rounded-md border-amber-500 py-3 px-3 bg-amber-800 text-white'
		type="button"
		onClick={handleAdd}
		>Add note</button>
	</div>

	{/* // updateForm */}

	{updateForm.id !== "" && (
   <div className="flex flex-col gap-2 border border-green-700 px-3 py-3">
    <div className="flex flex-col gap-2 border border-green-700 px-3 py-3">
  <label className="font-bold" htmlFor="title">
    Title
  </label>
  <input
    className="border border-amber-500 px-3 py-3"
    type="text"
    id="title"
    value={updateForm.title}
    onChange={(e) =>
      setUpdateForm({ ...updateForm, title: e.target.value })
    }
	
  />

  <label className="font-bold" htmlFor="content">
    Content
  </label>
  <textarea
    className="border border-amber-500 px-3 py-3"
    id="content"
    value={updateForm.content}
    onChange={(e) =>
      setUpdateForm({ ...updateForm, content: e.target.value })
    }
  />

  <button
    className="cursor-pointer rounded-md border-amber-500 bg-amber-800 px-3 py-3 text-white"
    type="button"
    onClick={handleUpdate}
  >
    Update note
  </button>
</div>
  </div>
)}

	


	

	{notes.map((note) => (
  <div className='border border-amber-400 py-3 px-3 w-1/2 items-center mx-auto'
  key={note.id}>
    <h2>{note.title}</h2>
    <p>{note.content}</p>
	<div className='flex flex-row gap-3 justify-between'>
		<button
		type="button"
		onClick={() => handleDelete(note.id)}
		className="cursor-pointer rounded-md bg-red-700 px-3 py-2 text-white"
		>
		Delete
		</button>
		<button className="cursor-pointer rounded-md bg-blue-700 px-3 py-2 text-white"
		onClick={() => handleEdit(note)}
		>Edit</button>
	</div>
  </div>
))}
	</div>
  )
}

