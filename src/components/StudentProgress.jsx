import { TrendingUp } from 'lucide-react';
import './StudentProgress.css';

const StudentProgress = () => {
  const progressData = [
    {
      id: 1,
      subject: 'Grade 10 - Math',
      progress: 85,
      color: 'math'
    },
    {
      id: 2,
      subject: 'Grade 11 - Physics',
      progress: 92,
      color: 'physics'
    }
  ];

  return (
    <div className="student-progress-container">
      <div className="student-progress-header">
        <h3 className="student-progress-title">Student Progress</h3>
        <TrendingUp className="student-progress-icon" />
      </div>
      <div className="progress-list">
        {progressData.map((item) => (
          <div key={item.id} className="progress-item">
            <div className="progress-header">
              <span className="progress-subject">{item.subject}</span>
              <span className="progress-percentage">{item.progress}%</span>
            </div>
            <div className="progress-bar-container">
              <div 
                className={`progress-bar ${item.color}`}
                style={{ width: `${item.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentProgress;