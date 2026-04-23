import { render, screen, fireEvent } from '@testing-library/react';
import ErrorBanner from '../ErrorBanner';

describe('ErrorBanner', () => {
  it('renders the error message', () => {
    render(<ErrorBanner message="Erro de conexão" onRetry={() => {}} />);
    expect(screen.getByText('Erro de conexão')).toBeInTheDocument();
  });

  it('renders the retry button', () => {
    render(<ErrorBanner message="Erro" onRetry={() => {}} />);
    expect(screen.getByRole('button', { name: /tentar novamente/i })).toBeInTheDocument();
  });

  it('calls onRetry when button is clicked', () => {
    const onRetry = jest.fn();
    render(<ErrorBanner message="Erro" onRetry={onRetry} />);
    fireEvent.click(screen.getByRole('button', { name: /tentar novamente/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
