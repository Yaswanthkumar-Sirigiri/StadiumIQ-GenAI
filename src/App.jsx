import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import FanHub from './pages/fan/FanHub';
import CommandCenter from './pages/organizer/CommandCenter';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Navigate to="/fan" replace />} />
          <Route path="/fan/*" element={<FanHub />} />
          <Route path="/organizer/*" element={<CommandCenter />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
