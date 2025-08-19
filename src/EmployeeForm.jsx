import { useState } from 'react';

export default function EmployeeForm({ onAdd }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [photo, setPhoto] = useState('');
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!name.trim()) e.name = 'Name is required';
    if (!role.trim()) e.role = 'Role is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    onAdd({ name: name.trim(), role: role.trim(), photo: photo.trim() });
    setName(''); setRole(''); setPhoto(''); setErrors({});
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>Add Employee</h2>

      <label>Name
        <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g., Kanaga Kousalya" />
      </label>
      <small className="error">{errors.name || ''}</small>

      <label>Role
        <input value={role} onChange={e => setRole(e.target.value)} placeholder="e.g., Frontend Developer" />
      </label>
      <small className="error">{errors.role || ''}</small>

      <label>Image URL (optional)
        <input value={photo} onChange={e => setPhoto(e.target.value)} placeholder="https://..." />
      </label>

      <button className="btn primary" type="submit">Add</button>
    </form>
  );
}
