import React from 'react';
import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';

test('renders the psGUI home page', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { name: 'pScheduler GUI' })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('link', { name: 'Run measurement' })
  ).toHaveAttribute('href', '/runmeasurement');
});
