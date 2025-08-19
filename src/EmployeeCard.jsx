export default function EmployeeCard({ id, name, role, photo, onDelete }) {
  const img = photo && photo.trim() ? photo : `https://i.pravatar.cc/150?u=${encodeURIComponent(name)}`;
  return (
    <div className="card emp-card">
      <div className="emp-header">
        <img className="avatar" src={img} alt={name} />
        <div>
          <h3 className="emp-name">{name}</h3>
          <p className="emp-role">{role}</p>
        </div>
      </div>
      <div className="actions">
        <button className="btn outline" onClick={() => onDelete(id)}>Delete</button>
      </div>
    </div>
  );
}
