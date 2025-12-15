export default function Appointments({ appointments, selectedDate, onAdd, onEdit, onDelete }) {
  const dayAppointments = appointments
    .filter(a => a.date === selectedDate)
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <section className="appointments-section">
      <div className="section-header">
        <h3>Turnos del día</h3>
        <button className="btn btn-primary" onClick={onAdd}>Nueva Cita</button>
      </div>

      <div className="appointments-list">
        {dayAppointments.length === 0 && <p>No hay turnos.</p>}

        {dayAppointments.map(a => (
          <div key={a.id} className="appointment-item">
            <div>
              <h4>{a.patient}</h4>
              <div className="appointment-time">{a.time} - {a.type}</div>
            </div>
            <div>
              <button className="edit-btn" onClick={() => onEdit(a)}>✏️</button>
              <button className="delete-btn" onClick={() => onDelete(a.id)}>🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
