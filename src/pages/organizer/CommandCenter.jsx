import React, { useState } from 'react';
import HeatmapWidget from '../../components/organizer/HeatmapWidget';
import ActionPanel from '../../components/organizer/ActionPanel';
import { Activity, Users, ShieldAlert, BarChart2 } from 'lucide-react';
import './CommandCenter.css';

const CommandCenter = () => {
  return (
    <div className="command-center-container animate-fade-in">
      <header className="cc-header glass-panel">
        <div className="cc-logo">
          <ShieldAlert className="logo-icon" />
          <h1>Command Center</h1>
        </div>
        <div className="cc-stats">
          <div className="stat-item">
            <Users size={16} /> <span>Attendance: 65,420</span>
          </div>
          <div className="stat-item warning">
            <Activity size={16} /> <span>1 Active Alert</span>
          </div>
        </div>
      </header>
      
      <main className="cc-main">
        <div className="cc-dashboard-grid">
          <section className="map-section glass-panel">
            <h2><BarChart2 size={20} /> Live Crowd Density</h2>
            <HeatmapWidget />
          </section>
          
          <aside className="action-section glass-panel">
            <ActionPanel />
          </aside>
        </div>
      </main>
    </div>
  );
};

export default CommandCenter;
