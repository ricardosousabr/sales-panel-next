import { render, screen, fireEvent } from '@testing-library/react';
import UnitDetails from '../UnitDetails';
import type { UnitDTO } from '../../_lib/api';

const available: UnitDTO = { id: '5A', floor: 5, unitLetter: 'A', status: 'AVAILABLE', price: 308000, area: 70, buyer: null };
const reserved: UnitDTO = { id: '9C', floor: 9, unitLetter: 'C', status: 'RESERVED', price: 364000, area: 80, buyer: null };
const sold: UnitDTO = { id: '10A', floor: 10, unitLetter: 'A', status: 'SOLD', price: 382000, area: 85, buyer: 'Ana Lima' };

const base = {
  busy: false,
  buyerName: '',
  onBuyerNameChange: jest.fn(),
  onSell: jest.fn(),
  onRelease: jest.fn(),
  onCancel: jest.fn(),
};

beforeEach(() => jest.clearAllMocks());

describe('UnitDetails — sem seleção', () => {
  it('shows the placeholder when unit is null', () => {
    render(<UnitDetails {...base} unit={null} />);
    expect(screen.getByText('Selecione um apartamento')).toBeInTheDocument();
  });
});

describe('UnitDetails — unidade disponível', () => {
  it('renders unit id, floor, area and price', () => {
    render(<UnitDetails {...base} unit={available} />);
    expect(screen.getByText('5A')).toBeInTheDocument();
    expect(screen.getByText('5º andar')).toBeInTheDocument();
    expect(screen.getByText('70 m²')).toBeInTheDocument();
    expect(screen.getByText('R$ 308.000')).toBeInTheDocument();
  });

  it('shows the buyer name input', () => {
    render(<UnitDetails {...base} unit={available} />);
    expect(screen.getByPlaceholderText('Nome do comprador')).toBeInTheDocument();
  });

  it('shows the "Registrar venda" button', () => {
    render(<UnitDetails {...base} unit={available} />);
    expect(screen.getByRole('button', { name: /registrar venda/i })).toBeInTheDocument();
  });

  it('disables the sell button when buyerName is empty', () => {
    render(<UnitDetails {...base} unit={available} buyerName="" />);
    expect(screen.getByRole('button', { name: /registrar venda/i })).toBeDisabled();
  });

  it('enables the sell button when buyerName has text', () => {
    render(<UnitDetails {...base} unit={available} buyerName="João" />);
    expect(screen.getByRole('button', { name: /registrar venda/i })).not.toBeDisabled();
  });

  it('calls onSell when the sell button is clicked', () => {
    render(<UnitDetails {...base} unit={available} buyerName="João" />);
    fireEvent.click(screen.getByRole('button', { name: /registrar venda/i }));
    expect(base.onSell).toHaveBeenCalledTimes(1);
  });

  it('calls onBuyerNameChange when input changes', () => {
    render(<UnitDetails {...base} unit={available} />);
    fireEvent.change(screen.getByPlaceholderText('Nome do comprador'), { target: { value: 'Maria' } });
    expect(base.onBuyerNameChange).toHaveBeenCalledWith('Maria');
  });
});

describe('UnitDetails — unidade reservada', () => {
  it('shows "Confirmar venda" and "Liberar unidade" buttons', () => {
    render(<UnitDetails {...base} unit={reserved} />);
    expect(screen.getByRole('button', { name: /confirmar venda/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /liberar unidade/i })).toBeInTheDocument();
  });

  it('does not call onRelease immediately when "Liberar unidade" is clicked', () => {
    render(<UnitDetails {...base} unit={reserved} />);
    fireEvent.click(screen.getByRole('button', { name: /liberar unidade/i }));
    expect(base.onRelease).not.toHaveBeenCalled();
  });

  it('shows confirmation buttons after clicking "Liberar unidade"', () => {
    render(<UnitDetails {...base} unit={reserved} />);
    fireEvent.click(screen.getByRole('button', { name: /liberar unidade/i }));
    expect(screen.getByRole('button', { name: /sim, liberar/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /não/i })).toBeInTheDocument();
  });

  it('calls onRelease when "Sim, liberar" is confirmed', () => {
    render(<UnitDetails {...base} unit={reserved} />);
    fireEvent.click(screen.getByRole('button', { name: /liberar unidade/i }));
    fireEvent.click(screen.getByRole('button', { name: /sim, liberar/i }));
    expect(base.onRelease).toHaveBeenCalledTimes(1);
  });

  it('cancels confirmation when "Não" is clicked', () => {
    render(<UnitDetails {...base} unit={reserved} />);
    fireEvent.click(screen.getByRole('button', { name: /liberar unidade/i }));
    fireEvent.click(screen.getByRole('button', { name: /não/i }));
    expect(base.onRelease).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: /liberar unidade/i })).toBeInTheDocument();
  });
});

describe('UnitDetails — unidade vendida', () => {
  it('shows the buyer name', () => {
    render(<UnitDetails {...base} unit={sold} />);
    expect(screen.getByText('Ana Lima')).toBeInTheDocument();
  });

  it('shows "Cancelar venda" button', () => {
    render(<UnitDetails {...base} unit={sold} />);
    expect(screen.getByRole('button', { name: /cancelar venda/i })).toBeInTheDocument();
  });

  it('does not call onCancel immediately when "Cancelar venda" is clicked', () => {
    render(<UnitDetails {...base} unit={sold} />);
    fireEvent.click(screen.getByRole('button', { name: /cancelar venda/i }));
    expect(base.onCancel).not.toHaveBeenCalled();
  });

  it('shows confirmation buttons after clicking "Cancelar venda"', () => {
    render(<UnitDetails {...base} unit={sold} />);
    fireEvent.click(screen.getByRole('button', { name: /cancelar venda/i }));
    expect(screen.getByRole('button', { name: /sim, cancelar/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /não/i })).toBeInTheDocument();
  });

  it('calls onCancel when "Sim, cancelar" is confirmed', () => {
    render(<UnitDetails {...base} unit={sold} />);
    fireEvent.click(screen.getByRole('button', { name: /cancelar venda/i }));
    fireEvent.click(screen.getByRole('button', { name: /sim, cancelar/i }));
    expect(base.onCancel).toHaveBeenCalledTimes(1);
  });

  it('cancels confirmation when "Não" is clicked', () => {
    render(<UnitDetails {...base} unit={sold} />);
    fireEvent.click(screen.getByRole('button', { name: /cancelar venda/i }));
    fireEvent.click(screen.getByRole('button', { name: /não/i }));
    expect(base.onCancel).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: /cancelar venda/i })).toBeInTheDocument();
  });

  it('shows "Aguarde..." and disables button when busy', () => {
    render(<UnitDetails {...base} unit={sold} busy={true} />);
    const btn = screen.getByRole('button', { name: /aguarde/i });
    expect(btn).toBeDisabled();
  });
});
