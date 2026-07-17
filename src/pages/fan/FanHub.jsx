import React, { useState, useEffect } from 'react';
import { matchStatus } from '../../services/mockData';
import GenAIChat from '../../components/fan/GenAIChat';
import LiveMap from '../../components/fan/LiveMap';
import { Navigation, Clock, MessageSquare, Map as MapIcon, Settings } from 'lucide-react';
import './FanHub.css';

const FanHub = () => {
  const [activeTab, setActiveTab] = useState('hub'); // 'hub', 'map', 'chat'
  const [timeToKickoff, setTimeToKickoff] = useState('');

  useEffect(() => {
    const calculateTime = () => {
      const diff = new Date(matchStatus.kickoffTime) - new Date();
      if (diff <= 0) return '00:00:00';
      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff / 1000 / 60) % 60);
      const s = Math.floor((diff / 1000) % 60);
      return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };
    
    setTimeToKickoff(calculateTime());
    const interval = setInterval(() => setTimeToKickoff(calculateTime()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fan-hub-container animate-fade-in">
      <header className="fan-header glass-panel">
        <div className="match-info">
          <h2>{matchStatus.homeTeam} vs {matchStatus.awayTeam}</h2>
          <div className="timer">
            <Clock size={16} />
            <span>{timeToKickoff}</span>
          </div>
        </div>
        <button className="icon-btn"><Settings size={24} /></button>
      </header>

      <main className="fan-content">
        {activeTab === 'hub' && (
          <div className="hub-dashboard">
            <section className="quick-actions">
              <button className="btn-primary main-action" onClick={() => setActiveTab('map')}>
                <Navigation size={24} />
                <span>Navigate to my seat</span>
              </button>
            </section>
            
            <section className="status-cards">
              <div className="status-card glass-panel">
                <h3>Transport</h3>
                <p>Metro is running on time</p>
                <div className="eco-badge">Eco-Friendly</div>
              </div>
              <div className="status-card glass-panel">
                <h3>Crowd Level</h3>
                <p>Low congestion at Gate A</p>
              </div>
            </section>
          </div>
        )}
        
        {activeTab === 'map' && <LiveMap />}
        {activeTab === 'chat' && <GenAIChat />}
      </main>

      <nav className="fan-nav glass-panel">
        <button className={`nav-item ${activeTab === 'hub' ? 'active' : ''}`} onClick={() => setActiveTab('hub')}>
          <div className="nav-icon-wrapper">
            <span className="material-icons">home</span>
          </div>
          <span>Hub</span>
        </button>
        <button className={`nav-item ${activeTab === 'map' ? 'active' : ''}`} onClick={() => setActiveTab('map')}>
          <MapIcon size={24} />
          <span>Map</span>
        </button>
        <button className={`nav-item ${activeTab === 'chat' ? 'active' : ''}`} onClick={() => setActiveTab('chat')}>
          <MessageSquare size={24} />
          <span>GenAI</span>
        </button>
      </nav>
    </div>
  );
};

export default FanHub;
