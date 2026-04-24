import { render, screen } from '@testing-library/react';
import RecentSales from '../RecentSales';
import type { RecentSaleDTO } from '../../_lib/api';

const mockSales: RecentSaleDTO[] = [
  { unitId: '10A', buyer: 'Ana Lima', price: 382000, soldAt: '2024-01-01T00:00:00' },
  { unitId: '9B', buyer: 'Carlos Souza', price: 364000, soldAt: '2024-01-02T00:00:00' },
];

describe('RecentSales', () => {
  it('shows the empty state when there are no sales', () => {
    render(<RecentSales sales={[]} />);
    expect(screen.getByText('Nenhuma venda ainda')).toBeInTheDocument();
  });

  it('renders each buyer name', () => {
    render(<RecentSales sales={mockSales} />);
    expect(screen.getByText('Ana Lima')).toBeInTheDocument();
    expect(screen.getByText('Carlos Souza')).toBeInTheDocument();
  });

  it('renders each unit id', () => {
    render(<RecentSales sales={mockSales} />);
    expect(screen.getByText(/Unid\. 10A/)).toBeInTheDocument();
    expect(screen.getByText(/Unid\. 9B/)).toBeInTheDocument();
  });

  it('formats price as R$Xk', () => {
    render(<RecentSales sales={mockSales} />);
    expect(screen.getByText('R$382k')).toBeInTheDocument();
    expect(screen.getByText('R$364k')).toBeInTheDocument();
  });

  it('does not show empty state when there are sales', () => {
    render(<RecentSales sales={mockSales} />);
    expect(screen.queryByText('Nenhuma venda ainda')).not.toBeInTheDocument();
  });
});
