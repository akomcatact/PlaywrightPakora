// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders PlaywrightPakora title', () => {
    render(<App />);
    const titleElement = screen.getByText(/PlaywrightPakora/i);
    expect(titleElement).toBeInTheDocument();
});
