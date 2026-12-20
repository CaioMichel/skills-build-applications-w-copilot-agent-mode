import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the OctoFit navigation', () => {
  render(<App />);
  expect(screen.getByText('OctoFit Tracker')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Activities' })).toBeInTheDocument();
});
