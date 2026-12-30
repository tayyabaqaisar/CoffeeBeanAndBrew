import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App.jsx';

describe('Coffee Bean & Brew App', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders Tayyaba branding, Pakistani pricing, and Lahore café details', () => {
    render(<App />);
    expect(screen.getAllByText(/by Tayyaba/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Golden Mornings/i);
    expect(screen.getAllByText(/Rs\.\s*850/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/\+92-0000000000/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Lahore, Pakistan/i).length).toBeGreaterThan(0);
  });

  it('adds an item to the bag and updates badge count', () => {
    render(<App />);
    const menuSection = document.getElementById('menu');
    const addButtons = within(menuSection).getAllByRole('button', { name: /^Add$/i });
    fireEvent.click(addButtons[0]);
    expect(screen.getByTestId('cart-badge')).toHaveTextContent('1');

    fireEvent.click(screen.getByRole('button', { name: /Open shopping bag/i }));
    expect(screen.getByText(/Your Coffee Bag/i)).toBeInTheDocument();
    expect(screen.getByText(/Complete Demo Order/i)).toBeInTheDocument();
  }, 15000);

  it('filters menu items by category', () => {
    render(<App />);
    const menuSection = document.getElementById('menu');
    fireEvent.click(within(menuSection).getByRole('button', { name: /Whole Beans/i }));
    expect(
      within(menuSection).getByRole('heading', { name: /Sunburst House Roast Beans/i })
    ).toBeInTheDocument();
    expect(within(menuSection).queryByText(/Amber Caramel Cold Brew/i)).not.toBeInTheDocument();
  });

  it('opens the DevOps architecture modal', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /DevOps Stack/i }));
    expect(screen.getByText(/DevOps Delivery Architecture/i)).toBeInTheDocument();
    expect(screen.getByText(/GitHub Actions CI\/CD/i)).toBeInTheDocument();
  });
});
