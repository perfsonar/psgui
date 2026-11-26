import React from 'react';
import { render, screen, within } from '@testing-library/react';
import ReTable from './ReTable';

const columns = [
  {
    header: 'Measurement',
    accessorKey: 'x',
  },
  {
    header: 'Value',
    accessorKey: 'y',
  },
];

const data = [
  { x: 'Average latency', y: '12.5 ms' },
  { x: 'Delay variation', y: '0.8 ms' },
];

describe('ReTable', () => {
  it('renders column headers', () => {
    render(<ReTable columns={columns} data={data} />);

    expect(
      screen.getByRole('columnheader', { name: 'Measurement' })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('columnheader', { name: 'Value' })
    ).toBeInTheDocument();
  });

  it('renders measurement values in the correct rows', () => {
    render(<ReTable columns={columns} data={data} />);

    const rows = screen.getAllByRole('row');

    expect(rows).toHaveLength(3);

    expect(
      within(rows[1]).getByText('Average latency')
    ).toBeInTheDocument();

    expect(
      within(rows[1]).getByText('12.5 ms')
    ).toBeInTheDocument();

    expect(
      within(rows[2]).getByText('Delay variation')
    ).toBeInTheDocument();

    expect(
      within(rows[2]).getByText('0.8 ms')
    ).toBeInTheDocument();
  });

  it('renders headers when measurement data is empty', () => {
    render(<ReTable columns={columns} data={[]} />);

    expect(screen.getAllByRole('columnheader')).toHaveLength(2);
    expect(screen.getAllByRole('row')).toHaveLength(1);
  });
});
