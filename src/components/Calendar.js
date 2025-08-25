import React, { useMemo, useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';


const Calendar = ({ events }) => {
  const [viewDate, setViewDate] = useState(() => new Date()); 
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

 
  const eventDays = useMemo(() => {
    const days = new Set();
    events.forEach(e => {
      const d = new Date(e.date);
      if (d.getFullYear() === year && d.getMonth() === month) {
        days.add(d.getDate());
      }
    });
    return days;
  }, [events, year, month]);

 
  useEffect(() => {
    const monthName = viewDate.toLocaleString('default', { month: 'long' });
    document.title = `DWIT Events – ${monthName} ${year}`;
  }, [viewDate, year]);

  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 0);
  const daysInMonth = end.getDate();
  const startWeekday = (start.getDay() + 6) % 7; 

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(<div key={`pad-${i}`} />);
  for (let day = 1; day <= daysInMonth; day++) {
    const isEvent = eventDays.has(day);
    cells.push(
      <div key={day} className={`cal-cell ${isEvent ? 'event-day' : ''}`}>
        <div className="cal-day">{day}</div>
      </div>
    );
  }

  const monthName = viewDate.toLocaleString('default', { month: 'long' });

  return (
    <div className="calendar-wrapper">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <Button size="sm" variant="outline-secondary" onClick={prevMonth}>&laquo; Prev</Button>
        <h5 className="mb-0">{monthName} {year}</h5>
        <Button size="sm" variant="outline-secondary" onClick={nextMonth}>Next &raquo;</Button>
      </div>

      <div className="cal-grid cal-head">
        {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => (
          <div key={d} className="cal-head-cell">{d}</div>
        ))}
      </div>

      <div className="cal-grid">{cells}</div>

      <div className="mt-2">
        <span className="legend-box me-2" /> Event Day
      </div>
    </div>
  );
};

export default Calendar;
