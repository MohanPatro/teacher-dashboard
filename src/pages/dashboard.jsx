import { useEffect, useState } from 'react';
import { Settings } from 'lucide-react';
import ClassOverview from '../components/classOverview';
import UpcomingClasses from '../components/upcomingClasses';
import StudentProgress from '../components/StudentProgress';
import RecentActivity from '../components/RecentActivity';
import Assignments from '../components/Assignments';
import Announcements from '../components/Announcements';
import CalendarWidget from '../components/CalanderWidget';
import SettingsDrawer from '../components/SettingsDrawer';
import './dashboard.css';

const Dashboard = () => {
  const defaultComponents = {
    classOverview: { id: 'classOverview', name: 'Class Overview', enabled: true },
    upcomingClasses: { id: 'upcomingClasses', name: 'Upcoming Classes', enabled: true },
    studentProgress: { id: 'studentProgress', name: 'Student Progress', enabled: true },
    recentActivity: { id: 'recentActivity', name: 'Recent Activity', enabled: true },
    assignments: { id: 'assignments', name: 'Assignments', enabled: true },
    announcements: { id: 'announcements', name: 'Announcements', enabled: true },
    calendar: { id: 'calendar', name: 'Calendar Widget', enabled: true }
  };



  const [components, setComponents] = useState({});
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);


    useEffect(()=>{
    let componentData=localStorage.getItem('componentData');

    componentData ? setComponents(JSON.parse(componentData)):setComponents(defaultComponents)

  },[])

    useEffect(() => {
        if (Object.keys(components).length > 0) {
        localStorage.setItem('componentData', JSON.stringify(components));
        }
    }, [components]);

  const toggleComponent = (componentId) => {
    setComponents(prev => ({
      ...prev,
      [componentId]: {
        ...prev[componentId],
        enabled: !prev[componentId].enabled
      }
    }));

  };

  const resetToDefault = () => {
    setComponents(defaultComponents);
    localStorage.setItem('componentData',JSON.stringify(defaultComponents))

  };

  const enabledComponents = Object.keys(components).filter(key => components[key].enabled);

  const componentMap = {
    classOverview: ClassOverview,
    upcomingClasses: UpcomingClasses,
    studentProgress: StudentProgress,
    recentActivity: RecentActivity,
    assignments: Assignments,
    announcements: Announcements,
    calendar: CalendarWidget
  };

  const getGridClass = () => {
    const count = enabledComponents.length;
    if (count <= 2) return 'grid-1-2';
    if (count <= 4) return 'grid-3-4';
    return 'grid-5-plus';
  };

  return (
    <div className="dashboard-container">
      
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Welcome back, Mr. Mohan Patro!</h1>
          <p>Here's what's happening in your classes today.</p>
        </div>
        <button
          onClick={() => setIsSettingsOpen(true)}
          className="settings-button"
        >
          <Settings className="settings-icon" />
        </button>
      </div>

    



      <div className={`dashboard-grid ${getGridClass()}`}>
        {enabledComponents.map((componentId) => {
          const Component = componentMap[componentId];
          return (
            <div key={componentId} className="component-wrapper">
              <Component />
            </div>
          );
        })}
      </div>




      <SettingsDrawer
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        components={components}
        onToggleComponent={toggleComponent}
        onReset={resetToDefault}
      />
    </div>
  );
};

export default Dashboard;