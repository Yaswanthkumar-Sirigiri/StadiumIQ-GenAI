import React, { useState, useEffect } from 'react';
import { apiClient } from '../../services/apiClient';
import { MapPin, Navigation as NavIcon } from 'lucide-react';
import './LiveMap.css';

const LiveMap = () => {
  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoute = async () => {
      const data = await apiClient.getNavigationRoute('Seat A12');
      setRoute(data);
      setLoading(false);
    };
    fetchRoute();
  }, []);

  return (
    <div className="live-map-container glass-panel animate-fade-in">
      <div className="map-view">
        <div className="mock-map">
          {/* Mock visual map representation */}
          <div className="map-node start">You</div>
          <div className="map-path green"></div>
          <div className="map-node">Gate B</div>
          <div className="map-path yellow"></div>
          <div className="map-node destination">Seat A12</div>
        </div>
      </div>
      
      <div className="navigation-panel">
        <h3><NavIcon size={18} /> Route to Seat A12</h3>
        {loading ? (
          <p>Calculating best route...</p>
        ) : (
          <>
            <div className="route-stats">
              <span>Time: {route.estimatedTime}</span>
              <span className="eco-badge">Step-free available</span>
            </div>
            <ul className="instructions-list">
              {route.instructions.map((inst, idx) => (
                <li key={idx}>
                  <MapPin size={14} className="inst-icon" /> {inst}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
};

export default LiveMap;
