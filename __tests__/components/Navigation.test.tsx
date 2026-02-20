import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Navigation from '@/components/Navigation'

vi.mock('next/navigation', () => ({
  usePathname: vi.fn(() => '/'),
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
  }),
}))

describe('Navigation', () => {
  it('renders logo image', () => {
    render(<Navigation />)
    const logo = screen.getByAltText('The Jael Group')
    expect(logo).toBeInTheDocument()
  })

  it('renders all navigation links', () => {
    render(<Navigation />)
    expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /services/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /about/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /success stories/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /products/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument()
  })

  it('renders mobile menu button', () => {
    render(<Navigation />)
    const menuButton = screen.getByLabelText('Toggle menu')
    expect(menuButton).toBeInTheDocument()
  })

  it('has correct link hrefs', () => {
    render(<Navigation />)
    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: /services/i })).toHaveAttribute('href', '/services')
    expect(screen.getByRole('link', { name: /about/i })).toHaveAttribute('href', '/about')
    expect(screen.getByRole('link', { name: /success stories/i })).toHaveAttribute('href', '/success')
    expect(screen.getByRole('link', { name: /products/i })).toHaveAttribute('href', '/products')
    expect(screen.getByRole('link', { name: /contact/i })).toHaveAttribute('href', '/contact')
  })

  it('renders top accent bar', () => {
    render(<Navigation />)
    const topBar = document.querySelector('.h-2.bg-\\[\\#EAB308\\]')
    expect(topBar).toBeInTheDocument()
  })
})