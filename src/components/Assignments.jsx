import React from 'react';
import { BookOpen, AlertTriangle, CheckCircle } from 'lucide-react';
import './Assignments.css';

const Assignments = () => {
  const assignments = [
    {
      id: 1,
      title: 'Algebra Quiz',
      dueDate: 'Due: Tomorrow',
      status: 'pending',
      count: 12
    },
    {
      id: 2,
      title: 'Physics Lab Report',
      dueDate: 'Due: Friday',
      status: 'completed',
      count: null
    }
  ];

  const getStatusIcon = (status) => {
    return status === 'pending' ? 
      <AlertTriangle className="status-icon warning" /> : 
      <CheckCircle className="status-icon success" />;
  };

  const getStatusText = (assignment) => {
    return assignment.status === 'pending' ? 
      `${assignment.count} pending` : 
      'All submitted';
  };

  return (
    <div className="assignments-container">
      <div className="assignments-header">
        <h3 className="assignments-title">Assignments</h3>
        <BookOpen className="assignments-icon" />
      </div>
      <div className="assignments-list">
        {assignments.map((assignment) => (
          <div key={assignment.id} className="assignment-item">
            <div className="assignment-info">
              <div className="assignment-title">{assignment.title}</div>
              <div className="assignment-due">{assignment.dueDate}</div>
            </div>
            <div className="assignment-status">
              <span className={`status-text ${assignment.status}`}>
                {getStatusText(assignment)}
              </span>
              {getStatusIcon(assignment.status)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Assignments;