import { useState } from "react";
import '../style/style.css'

const months = [
  "Enero","Febrero","Marzo","Abril","Mayo","Junio",
  "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"
];

export default function Calendar({ appointments, onSelectDate }) {
  const [current, setCurrent] = useState(new Date());

  const year = current.getFullYear();
  const month = current.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDay = new Date(year, month, 1).getDay();

  const changeMonth = (offset) => {
    setCurrent(new Date(year, month + offset, 1));
  };

  return (
    <section className="calendar-section">
      <div className="calendar-header">
        <h3>Agenda de cortes</h3>
        <div className="calendar-nav">
          <button onClick={() => changeMonth(-1)}>◀</button>
          <span>{months[month]} {year}</span>
          <button onClick={() => changeMonth(1)}>▶</button>
        </div>
      </div>

      <div className="calendar-grid">
        {["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"].map(d => (
          <div key={d} className="calendar-day-header">{d}</div>
        ))}

        {[...Array(startDay)].map((_, i) => (
          <div key={i} className="calendar-day other-month" />
        ))}

        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const count = appointments.filter(a => a.date === date).length;

          return (
            <div key={day} className="calendar-day" onClick={() => onSelectDate(date)}>
              <div className="day-number">{day}</div>
              {count > 0 && <span className="appointment-badge">{count} turno(s)</span>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
