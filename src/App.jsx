import { useState } from "react";
import "./App.css";

function EmployeeCard({ name, role, photo, onDelete }) {
  return (
    <div className="card">
      <img src={photo} alt={name} />
      <h2>{name}</h2>
      <p>{role}</p>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

function App() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Arun", role: "Developer", photo: "https://via.placeholder.com/150" },
    { id: 2, name: "Priya", role: "Designer", photo: "https://via.placeholder.com/150" }
  ]);

  const [form, setForm] = useState({ name: "", role: "", photo: "" });

  const addEmployee = (e) => {
    e.preventDefault();
    if (!form.name || !form.role) return;
    setEmployees([
      ...employees,
      { id: Date.now(), name: form.name, role: form.role, photo: form.photo || "https://via.placeholder.com/150" }
    ]);
    setForm({ name: "", role: "", photo: "" });
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  return (
    <div className="App">
      <h1>Employee Directory</h1>
      <form onSubmit={addEmployee}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Role"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={form.photo}
          onChange={(e) => setForm({ ...form, photo: e.target.value })}
        />
        <button type="submit">Add Employee</button>
      </form>

      <h2>Total Employees: {employees.length}</h2>
      <div className="employee-list">
        {employees.map((emp) => (
          <EmployeeCard
            key={emp.id}
            {...emp}
            onDelete={() => deleteEmployee(emp.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
