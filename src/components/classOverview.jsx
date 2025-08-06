import { Users } from 'lucide-react';
import './classOverview.css';

const ClassOverview = () => {
  return (
    <div className="class-overview-container">
      <div className="class-overview-header">
        <h3 className="class-overview-title">Class Overview</h3>
        <Users className="class-overview-icon" />
      </div>
      <div className="class-overview-stats">
        <div className="stat-item">
          <div className="stat-number primary">28</div>
          <div className="stat-label">Total Students</div>
        </div>
        <div className="stat-item">
          <div className="stat-number secondary">5</div>
          <div className="stat-label">Active Classes</div>
        </div>
      </div>
    </div>
  );
};

export default ClassOverview;