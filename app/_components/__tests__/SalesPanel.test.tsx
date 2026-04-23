import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import SalesPanel from '../SalesPanel';
import type { UnitDTO, MetricsDTO, RecentSaleDTO } from '../../_lib/api';

const mockRefresh = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({ refresh: mockRefresh }),
}));

jest.mock('../../_lib/api', () => ({
  api: {
    units: {
      sell: jest.fn().mockResolvedValue({}),
      release: jest.fn().mockResolvedValue({}),
      cancel: jest.fn().mockResolvedValue({}),
    },
  },
}));

const units: UnitDTO[] = [
  { id: '10A', floor: 10, unitLetter: 'A', status: 'SOLD',      price: 382000, area: 85, buyer: 'Ana Lima' },
  { id: '10B', floor: 10, unitLetter: 'B', status: 'AVAILABLE', price: 364000, area: 80, buyer: null },
  { id: '10C', floor: 10, unitLetter: 'C', status: 'AVAILABLE', price: 364000, area: 80, buyer: null },
  { id: '10D', floor: 10, unitLetter: 'D', status: 'RESERVED',  price: 382000, area: 85, buyer: null },
];

const metrics: MetricsDTO = { sold: 1, available: 2, reserved: 1, revenue: 382000 };

const recentSales: RecentSaleDTO[] = [
  { unitId: '10A', buyer: 'Ana Lima', price: 382000, soldAt: '2024-01-01T00:00:00' },
];

beforeEach(() => jest.clearAllMocks());

describe('SalesPanel', () => {
  it('renders the header', () => {
    render(<SalesPanel units={units} metrics={metrics} recentSales={recentSales} />);
    expect(screen.getByText(/Edifício Aurora/)).toBeInTheDocument();
  });

  it('renders all metric cards', () => {
    render(<SalesPanel units={units} metrics={metrics} recentSales={recentSales} />);
    expect(screen.getByText('Vendidas')).toBeInTheDocument();
    expect(screen.getByText('Disponíveis')).toBeInTheDocument();
    expect(screen.getByText('Reservadas')).toBeInTheDocument();
    expect(screen.getByText('Receita')).toBeInTheDocument();
  });

  it('shows the initialError banner when provided', () => {
    render(
      <SalesPanel
        units={[]}
        metrics={{ sold: 0, available: 0, reserved: 0, revenue: 0 }}
        recentSales={[]}
        initialError="Backend indisponível"
      />,
    );
    expect(screen.getByText('Backend indisponível')).toBeInTheDocument();
  });

  it('shows unit details when a unit button is clicked', () => {
    render(<SalesPanel units={units} metrics={metrics} recentSales={recentSales} />);
    const buttons = screen.getAllByRole('button').filter(b => b.textContent?.includes('andar'));
    fireEvent.click(buttons[0]);
    expect(screen.queryByText('Selecione um apartamento')).not.toBeInTheDocument();
  });

  it('calls router.refresh after a successful sell action', async () => {
    const { api } = await import('../../_lib/api');
    render(<SalesPanel units={units} metrics={metrics} recentSales={recentSales} />);

    // Select an available unit (10B)
    const buttons = screen.getAllByRole('button').filter(b => b.textContent?.includes('andar'));
    const unitBtn = buttons.find(b => b.textContent?.includes('B'));
    fireEvent.click(unitBtn!);

    // Fill buyer name and sell
    const input = screen.getByPlaceholderText('Nome do comprador');
    fireEvent.change(input, { target: { value: 'João Silva' } });
    fireEvent.click(screen.getByRole('button', { name: /registrar venda/i }));

    await waitFor(() => {
      expect(api.units.sell).toHaveBeenCalledWith('10B', 'João Silva');
      expect(mockRefresh).toHaveBeenCalledTimes(1);
    });
  });
});
