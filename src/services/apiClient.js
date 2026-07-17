import { userProfile, matchStatus, stadiumZones, transportOptions, genAIResponses } from './mockData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const apiClient = {
  // Navigation & Wayfinding
  async getNavigationRoute(destination, accessibilityProfile = {}) {
    await delay(300); // Simulate network latency
    return {
      path: ['A', 'B', 'C'],
      estimatedTime: '5 min',
      instructions: [
        'Walk straight for 50m',
        'Turn right at Gate B',
        'Your destination is on the left'
      ]
    };
  },

  // Crowd Analytics
  async getStadiumHeatmap() {
    await delay(500);
    return stadiumZones;
  },

  // Transport
  async getTransportOptions() {
    await delay(200);
    return transportOptions;
  },

  // GenAI Service
  async sendChatMessage(message) {
    await delay(800);
    // Simple matching for mock
    for (const [key, response] of Object.entries(genAIResponses)) {
      if (key !== 'default' && message.toLowerCase().includes(key.toLowerCase())) {
        return response;
      }
    }
    return genAIResponses['default'];
  },

  // Operations/Command Center
  async getOperationalInsights() {
    await delay(600);
    return [
      "Gate C is 30% more congested than usual.",
      "High volume of fans expected at Metro station in 15 mins."
    ];
  }
};
