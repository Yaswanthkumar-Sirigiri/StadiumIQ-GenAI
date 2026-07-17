// Mock Data for the application

export const userProfile = {
  id: 'u1',
  role: 'FAN',
  name: 'Alex Fan',
  accessibility: {
    wheelchair: false,
    highContrast: false,
    largeText: false,
  }
};

export const matchStatus = {
  homeTeam: 'USA',
  awayTeam: 'Brazil',
  kickoffTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
  status: 'PRE_MATCH'
};

export const stadiumZones = [
  { id: 'z1', name: 'Gate A', density: 'LOW', incident: null },
  { id: 'z2', name: 'Gate B', density: 'MEDIUM', incident: null },
  { id: 'z3', name: 'Gate C', density: 'HIGH', incident: { type: 'SURGE', severity: 'MEDIUM' } },
  { id: 'z4', name: 'Food Court North', density: 'LOW', incident: null },
  { id: 'z5', name: 'Seating Block 100', density: 'MEDIUM', incident: null },
];

export const transportOptions = [
  { id: 't1', type: 'Metro', time: '15 min', cost: '$2.50', ecoScore: 'HIGH', co2: '0.5 kg' },
  { id: 't2', type: 'Shuttle Bus', time: '20 min', cost: 'Free', ecoScore: 'HIGH', co2: '1.2 kg' },
  { id: 't3', type: 'Rideshare', time: '10 min', cost: '$15.00', ecoScore: 'LOW', co2: '3.5 kg' },
];

export const genAIResponses = {
  "Where is the nearest accessible restroom?": "The nearest accessible restroom is located near Section 102, about a 2-minute walk from your current location. Would you like me to start navigation?",
  "How do I get to gate C?": "Gate C is currently experiencing high congestion. I recommend using Gate B instead, which is a 4-minute walk away. Should I show you the route?",
  "default": "I'm your GenAI Assistant. I can help with navigation, multilingual translation, or general questions about the match."
};
