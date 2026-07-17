import React, { useState, useEffect } from 'react';
import { apiClient } from '../../services/apiClient';
import './HeatmapWidget.css';

const HeatmapWidget = () => {
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchZones = async () => {
      const data = await apiClient.getStadiumHeatmap();
      setZones(data);
      setLoading(false);
    };
    fetchZones();
    // Simulate real-time updates
    const interval = setInterval(fetchZones, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="heatmap-loading">Loading stadium data...</div>;

  return (
    <div className="heatmap-container">
      <div className="stadium-graphic">
        {zones.map(zone => (
          <div key={zone.id} className={`stadium-zone density-${zone.density.toLowerCase()}`}>
            <span className="zone-name">{zone.name}</span>
            {zone.incident && (
              <span className="incident-indicator blink">!</span>
            )}
          </div>
        ))}
      </div>
      <div className="heatmap-legend">
        <div className="legend-item"><span className="color-box low"></span> Low</div>
        <div className="legend-item"><span className="color-box medium"></span> Medium</div>
        <div className="legend-item"><span className="color-box high"></span> High</div>
      </div>
    </div>
  );
};

export default HeatmapWidget;
