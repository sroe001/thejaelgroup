import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Footer from '@/components/Footer'

describe('Footer', () => {
  it('renders logo', () => {
    render(<Footer />)
    const logo = screen.getByAltText('The Jael Group')
    expect(logo).toBeInTheDocument()
  })

  it('renders tagline', () => {
    render(<Footer />)
    expect(screen.getByText('Enjoyable, Effective, Simple')).toBeInTheDocument()
    expect(screen.getByText('Turning vision into measurable victories')).toBeInTheDocument()
  })

  it('renders Quick Links section', () => {
    render(<Footer />)
    expect(screen.getByText('Quick Links')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Services' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About Us' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Client Success' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Contact' })).toBeInTheDocument()
  })

  it('renders Connect section', () => {
    render(<Footer />)
    expect(screen.getByText('Connect')).toBeInTheDocument()
  })

  it('renders social media links', () => {
    render(<Footer />)
    const linkedinLink = screen.getByLabelText('LinkedIn')
    const twitterLink = screen.getByLabelText('Twitter')
    const emailLink = screen.getByLabelText('Email')
    
    expect(linkedinLink).toBeInTheDocument()
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/jalyn-q-roe-24b49410')
    expect(linkedinLink).toHaveAttribute('target', '_blank')
    
    expect(twitterLink).toBeInTheDocument()
    expect(twitterLink).toHaveAttribute('href', 'https://x.com/thejaelgroup')
    
    expect(emailLink).toBeInTheDocument()
    expect(emailLink).toHaveAttribute('href', 'mailto:info@thejaelgroup.com')
  })

  it('renders copyright with current year', () => {
    render(<Footer />)
    const currentYear = new Date().getFullYear()
    expect(screen.getByText(new RegExp(`${currentYear} The Jael Group`))).toBeInTheDocument()
  })

  it('renders Strategy & Business Advisor text', () => {
    render(<Footer />)
    expect(screen.getByText('Strategy & Business Advisor')).toBeInTheDocument()
  })
})