import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ id: "", name: "", age: "", year: "" });
  const [editing, setEditing] = useState(false);

  const fetchStudents = () => {
    axios.get("http://127.0.0.1:8000/students")
      .then((res) => setStudents(res.data));
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editing) {
      await axios.put(`http://127.0.0.1:8000/students/${form.id}`, form);
      setEditing(false);
    } else {
      await axios.post("http://127.0.0.1:8000/students", form);
    }

    setForm({ id: "", name: "", age: "", year: "" });
    fetchStudents();
  };

  const handleEdit = (student) => {
    setForm(student);
    setEditing(true);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/students/${id}`);
    fetchStudents();
  };

  return (
    <div className="min-h-screen bg-primary text-textlight p-8">

      <h1 className="text-3xl font-bold mb-6 text-accent">
        Student Management Dashboard
      </h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-secondary p-4 rounded-lg shadow-lg mb-6 grid md:grid-cols-4 gap-3"
      >
        <input className="p-2 rounded bg-primary border border-accent"
          placeholder="ID" value={form.id}
          onChange={(e)=>setForm({...form,id:e.target.value})}/>
        <input className="p-2 rounded bg-primary border border-accent"
          placeholder="Name" value={form.name}
          onChange={(e)=>setForm({...form,name:e.target.value})}/>
        <input className="p-2 rounded bg-primary border border-accent"
          placeholder="Age" value={form.age}
          onChange={(e)=>setForm({...form,age:e.target.value})}/>
        <input className="p-2 rounded bg-primary border border-accent"
          placeholder="Year" value={form.year}
          onChange={(e)=>setForm({...form,year:e.target.value})}/>

        <button className="bg-accent text-primary font-bold p-2 rounded col-span-full hover:opacity-90">
          {editing ? "Update Student" : "Add Student"}
        </button>
      </form>

      {/* TABLE */}
      <div className="overflow-x-auto bg-secondary rounded-lg shadow-lg">
        <table className="w-full">
          <thead className="bg-primary text-accent">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Age</th>
              <th className="p-3 text-left">Year</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s)=>(
              <tr key={s.id} className="border-b border-primary hover:bg-primary">
                <td className="p-3">{s.id}</td>
                <td className="p-3">{s.name}</td>
                <td className="p-3">{s.age}</td>
                <td className="p-3">{s.year}</td>
                <td className="p-3 space-x-2">
                  <button
                    onClick={()=>handleEdit(s)}
                    className="bg-accent text-primary px-3 py-1 rounded font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={()=>handleDelete(s.id)}
                    className="bg-red-500 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;