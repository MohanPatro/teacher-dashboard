import { Calendar } from 'lucide-react';
import './CalendarWidget.css';

const CalendarWidget = () => {
  const events = [
    {
      id: 1,
      text: 'Staff Meeting - 2:00 PM',
      type: 'meeting'
    },
    {
      id: 2,
      text: 'Grade Submission Due',
      type: 'deadline'
    },
    {
      id: 3,
      text: 'Staff Meeting - 2:00 PM',
      type: 'meeting'
    },
    {
      id: 4,
      text: 'Grade Submission Due',
      type: 'deadline'
    }
  ];

  const getEventDotClass = (type) => {
    return type === 'meeting' ? 'event-dot violet' : 'event-dot purple';
  };

  return (
    <div className="calendar-widget-container">
      <div className="calendar-widget-header">
        <h3 className="calendar-widget-title">Calendar</h3>
        <Calendar className="calendar-widget-icon" />
      </div>
      <div className="calendar-date">
        <div className="date-number">05</div>
        <div className="date-text">Tuesday, August</div>
      </div>
      <div className="calendar-events">
        {events.map((event) => (
          <div key={event.id} className="calendar-event">
            <div className={getEventDotClass(event.type)}></div>
            <span className="event-text">{event.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarWidget;