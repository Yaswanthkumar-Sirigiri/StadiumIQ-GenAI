import { describe, it, expect } from 'vitest';
import { apiClient } from './apiClient';

describe('apiClient', () => {
  it('should return transport options', async () => {
    const options = await apiClient.getTransportOptions();
    expect(options).toBeDefined();
    expect(options.length).toBeGreaterThan(0);
  });

  it('should return specific GenAI responses for known queries', async () => {
    const response = await apiClient.sendChatMessage('Where is the nearest accessible restroom?');
    expect(response).toContain('Section 102');
  });

  it('should return default response for unknown queries', async () => {
    const response = await apiClient.sendChatMessage('Tell me a joke');
    expect(response).toContain('GenAI Assistant');
  });
});
