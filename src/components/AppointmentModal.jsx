import { useState, useEffect } from "react";

export default function AppointmentModal({ onClose, onSave, appointment }) {
  const [form, setForm] = useState({
    patient: "",
    date: "",
    time: "",
    type: "",
    notes: ""
  });

  useEffect(() => {
    if (appointment) {
      setForm({
        patient: appointment.patient || "",
        date: appointment.date || "",
        time: appointment.time || "",
        type: appointment.type || "",
        notes: appointment.notes || ""
      });
    }
  }, [appointment]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="modal" style={{ display: "flex" }}>
      <div className="modal-content">

        {/* Header */}
        <div className="modal-header">
          <h3 id="modal-title">
            {appointment ? "Editar Cita" : "Agendar Nueva Cita"}
          </h3>
          <button className="close-modal" onClick={onClose}>
            &times;
          </button>
        </div>

        {/* Form */}
        <form id="appointment-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="patient">Nombre del cliente</label>
            <input
              type="text"
              id="patient"
              className="form-control"
              value={form.patient}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Fecha</label>
            <input
              type="date"
              id="date"
              className="form-control"
              value={form.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="time">Hora</label>
            <input
              type="time"
              id="time"
              className="form-control"
              value={form.time}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="type">Tipo de Corte</label>
            <select
              id="type"
              className="form-control"
              value={form.type}
              onChange={handleChange}
              required
            >
              <option value="">Seleccione un tipo</option>
              <option value="Corte de cabello">Corte de cabello</option>
              <option value="Corte con barba">Corte de cabello con barba</option>
              <option value="Solo barba">Solo barba</option>
              <option value="Tintura de pelo">Tintura de pelo</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notas</label>
            <textarea
              id="notes"
              className="form-control"
              rows="3"
              value={form.notes}
              onChange={handleChange}
            />
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-cancel"
              onClick={onClose}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
            >
              Guardar Cita
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
