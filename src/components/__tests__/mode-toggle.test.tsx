import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ModeToggle from '../mode-toggle';

describe('ModeToggle', () => {
  test('renders with wake up mode selected by default', () => {
    render(<ModeToggle />);
    
    // Should have tablist role
    const tablist = screen.getByRole('tablist');
    expect(tablist).toBeInTheDocument();
    
    // Should have two tabs
    const wakeUpTab = screen.getByRole('tab', { name: /i want to wake up at/i });
    const fallAsleepTab = screen.getByRole('tab', { name: /i want to fall asleep at/i });
    
    expect(wakeUpTab).toBeInTheDocument();
    expect(fallAsleepTab).toBeInTheDocument();
    
    // Wake up tab should be selected by default
    expect(wakeUpTab).toHaveAttribute('aria-selected', 'true');
    expect(wakeUpTab).toHaveAttribute('aria-pressed', 'true');
    
    // Fall asleep tab should not be selected
    expect(fallAsleepTab).toHaveAttribute('aria-selected', 'false');
    expect(fallAsleepTab).toHaveAttribute('aria-pressed', 'false');
  });
});
