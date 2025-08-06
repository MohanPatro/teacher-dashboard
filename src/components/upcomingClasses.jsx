import { Clock } from 'lucide-react';
import './UpcomingClasses.css';

const UpcomingClasses = () => {
  const classes = [
    {
      id: 1,
      name: 'Mathematics - Grade 10',
      room: 'Room 204',
      time: '9:00 AM'
    },
    {
      id: 2,
      name: 'Physics - Grade 11',
      room: 'Lab 301',
      time: '11:30 AM'
    }
  ];

  return (
    <div className="upcoming-classes-container">
      <div className="upcoming-classes-header">
        <h3 className="upcoming-classes-title">Upcoming Classes</h3>
        <Clock className="upcoming-classes-icon" />
      </div>
      <div className="upcoming-classes-list">
        {classes.map((classItem) => (
          <div key={classItem.id} className="class-item">
            <div className="class-info">
              <div className="class-name">{classItem.name}</div>
              <div className="class-room">{classItem.room}</div>
            </div>
            <div className="class-time">{classItem.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingClasses;