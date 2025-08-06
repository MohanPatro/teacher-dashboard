import { Plus } from 'lucide-react';
import './Announcements.css';

const Announcements = () => {
  const announcements = [
    {
      id: 1,
      title: 'Parent-Teacher Meeting',
      content: 'Scheduled for next Friday at 3:00 PM',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Science Fair Preparation',
      content: 'Students need to submit project proposals by Monday',
      priority: 'medium'
    }
  ];

  return (
    <div className="announcements-container">
      <div className="announcements-header">
        <h3 className="announcements-title">Announcements</h3>
        <Plus className="add-announcement" />
      </div>
      <div className="announcements-list">
        {announcements.map((announcement) => (
          <div 
            key={announcement.id} 
            className={`announcement-item priority-${announcement.priority}`}
          >
            <div className="announcement-title">{announcement.title}</div>
            <div className="announcement-content">{announcement.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Announcements;