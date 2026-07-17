import React, { useState, useEffect } from 'react';
import { apiClient } from '../../services/apiClient';
import { AlertTriangle, Zap, PlayCircle } from 'lucide-react';
import './ActionPanel.css';

const ActionPanel = () => {
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    const fetchInsights = async () => {
      const data = await apiClient.getOperationalInsights();
      setInsights(data);
    };
    fetchInsights();
  }, []);

  return (
    <div className="action-panel-container">
      <h2><Zap size={20} /> AI Insights & Actions</h2>
      
      <div className="insights-list">
        {insights.map((insight, idx) => (
          <div key={idx} className="insight-card">
            <AlertTriangle size={16} className="insight-icon" />
            <p>{insight}</p>
          </div>
        ))}
      </div>
      
      <div className="decision-support">
        <h3>Decision Support</h3>
        <p className="support-desc">Run scenario simulations to evaluate outcomes.</p>
        <button className="btn-primary w-full run-sim-btn">
          <PlayCircle size={18} /> Run Crowd Surge Simulation
        </button>
      </div>
    </div>
  );
};

export default ActionPanel;
