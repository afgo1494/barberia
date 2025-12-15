import { useState } from "react";
import "../src/style/style.css";
import Sidebar from '../src/components/Sidebar.jsx';
import Calendar from "../src/components/Calendar";
import Appointments from "../src/components/Appointments";
import AppointmentModal from "../src/components/AppointmentModal";
import { initialAppointments } from "../src/data/appointments.js";

// Componente principal Dashboard
export default function App() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);

  const saveAppointment = (data) => {
    if (editingAppointment) {
      setAppointments(
        appointments.map(a =>
          a.id === editingAppointment.id ? { ...a, ...data } : a
        )
      );
    } else {
      setAppointments([
        ...appointments,
        { id: Date.now(), ...data }
      ]);
    }
    setModalOpen(false);
    setEditingAppointment(null);
  };

  const deleteAppointment = (id) => {
    if (confirm("¿Eliminar esta cita?")) {
      setAppointments(appointments.filter(a => a.id !== id));
    }
  };

  return (
    <div className="container">
      <Sidebar />

      <main className="main-content">

        <Calendar
          appointments={appointments}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />

        <Appointments
          appointments={appointments}
          selectedDate={selectedDate}
          onAdd={() => setModalOpen(true)}
          onEdit={(a) => {
            setEditingAppointment(a);
            setModalOpen(true);
          }}
          onDelete={deleteAppointment}
        />
      </main>

      {modalOpen && (
        <AppointmentModal
          onClose={() => setModalOpen(false)}
          onSave={saveAppointment}
          appointment={editingAppointment}
        />
      )}
    </div>
  );
}
