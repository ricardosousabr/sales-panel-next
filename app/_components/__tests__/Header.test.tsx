import { render, screen } from '@testing-library/react';
import Header from '../Header';

describe('Header', () => {
  it('renders the brand name', () => {
    render(<Header />);
    expect(screen.getByText('Prime')).toBeInTheDocument();
  });

  it('renders the building info subtitle', () => {
    render(<Header />);
    expect(screen.getByText(/10 andares/)).toBeInTheDocument();
    expect(screen.getByText(/40 total/)).toBeInTheDocument();
  });
});
