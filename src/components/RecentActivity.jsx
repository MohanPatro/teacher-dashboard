import { MessageCircle } from 'lucide-react';
import './RecentActivity.css';

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      text: 'Mohan submitted Assignment 3',
      time: '2 hours ago',
      type: 'submission'
    },
    {
      id: 2,
      text: 'New message from parent',
      time: '4 hours ago',
      type: 'message'
    },
    {
      id: 3,
      text: 'Quiz results uploaded',
      time: '1 day ago',
      type: 'upload'
    }
  ];

  const getActivityDotClass = (type) => {
    switch (type) {
      case 'submission': return 'activity-dot orange';
      case 'message': return 'activity-dot yellow';
      case 'upload': return 'activity-dot green';
      default: return 'activity-dot orange';
    }
  };

  return (
    <div className="recent-activity-container">
      <div className="recent-activity-header">
        <h3 className="recent-activity-title">Recent Activity</h3>
        <MessageCircle className="recent-activity-icon" />
      </div>
      <div className="activity-list">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-item">
            <div className={getActivityDotClass(activity.type)}></div>
            <div className="activity-content">
              <div className="activity-text">{activity.text}</div>
              <div className="activity-time">{activity.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;