import { render, screen } from '@testing-library/react';
import MetricCard from '../MetricCard';

describe('MetricCard', () => {
  it('renders the label', () => {
    render(<MetricCard label="Vendidas" value={22} color="text-red-500" />);
    expect(screen.getByText('Vendidas')).toBeInTheDocument();
  });

  it('renders a numeric value', () => {
    render(<MetricCard label="Vendidas" value={22} color="text-red-500" />);
    expect(screen.getByText('22')).toBeInTheDocument();
  });

  it('renders a string value', () => {
    render(<MetricCard label="Receita" value="R$7.3M" color="text-green-500" />);
    expect(screen.getByText('R$7.3M')).toBeInTheDocument();
  });

  it('applies the color class to the value', () => {
    render(<MetricCard label="Test" value={0} color="text-amber-500" />);
    expect(screen.getByText('0')).toHaveClass('text-amber-500');
  });
});
