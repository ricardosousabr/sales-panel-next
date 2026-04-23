import { render, screen, fireEvent } from '@testing-library/react';
import BuildingView from '../BuildingView';
import type { UnitDTO } from '../../_lib/api';

function makeUnitsById(overrides: Partial<Record<string, Partial<UnitDTO>>> = {}): Record<string, UnitDTO> {
  const units: Record<string, UnitDTO> = {};
  for (let floor = 10; floor >= 1; floor--) {
    for (const letter of ['A', 'B', 'C', 'D']) {
      const id = `${floor}${letter}`;
      units[id] = {
        id,
        floor,
        unitLetter: letter,
        status: 'AVAILABLE',
        price: 300000,
        area: 70,
        buyer: null,
        ...overrides[id],
      };
    }
  }
  return units;
}

describe('BuildingView', () => {
  it('renders a floor label for each of the 10 floors', () => {
    render(<BuildingView unitsById={makeUnitsById()} selected={null} onSelect={() => {}} salesPct={0} />);
    for (let f = 1; f <= 10; f++) {
      expect(screen.getByText(`${f}º`)).toBeInTheDocument();
    }
  });

  it('renders 40 unit buttons', () => {
    render(<BuildingView unitsById={makeUnitsById()} selected={null} onSelect={() => {}} salesPct={0} />);
    expect(screen.getAllByRole('button')).toHaveLength(40);
  });

  it('calls onSelect with the unit id when a button is clicked', () => {
    const onSelect = jest.fn();
    render(<BuildingView unitsById={makeUnitsById()} selected={null} onSelect={onSelect} salesPct={0} />);
    fireEvent.click(screen.getAllByRole('button')[0]);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(expect.any(String));
  });

  it('renders all three legend labels', () => {
    render(<BuildingView unitsById={makeUnitsById()} selected={null} onSelect={() => {}} salesPct={0} />);
    expect(screen.getByText('Disponível')).toBeInTheDocument();
    expect(screen.getByText('Vendido')).toBeInTheDocument();
    expect(screen.getByText('Reservado')).toBeInTheDocument();
  });

  it('renders the progress percentage', () => {
    render(<BuildingView unitsById={makeUnitsById()} selected={null} onSelect={() => {}} salesPct={55} />);
    expect(screen.getByText('55%')).toBeInTheDocument();
  });

  it('renders a pulse placeholder for missing units', () => {
    render(<BuildingView unitsById={{}} selected={null} onSelect={() => {}} salesPct={0} />);
    expect(screen.queryAllByRole('button')).toHaveLength(0);
  });
});
