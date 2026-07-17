import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import GenAIChat from './GenAIChat';

describe('GenAIChat Component', () => {
  it('renders initial assistant message', () => {
    render(<GenAIChat />);
    expect(screen.getByText(/Hi, I'm your GenAI Assistant/i)).toBeInTheDocument();
  });

  it('allows user to send a message and shows typing indicator', async () => {
    render(<GenAIChat />);
    const input = screen.getByPlaceholderText(/Ask me anything/i);
    const button = screen.getByRole('button');

    fireEvent.change(input, { target: { value: 'Hello' } });
    fireEvent.click(button);

    expect(screen.getByText('Hello')).toBeInTheDocument();
    expect(screen.getByText(/Typing\.\.\./i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByText(/Typing\.\.\./i)).not.toBeInTheDocument();
    }, { timeout: 1500 });
  });
});
