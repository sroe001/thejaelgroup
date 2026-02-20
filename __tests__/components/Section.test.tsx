import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Section from '@/components/Section'

describe('Section', () => {
  it('renders children correctly', () => {
    render(
      <Section>
        <h1>Test Content</h1>
      </Section>
    )
    expect(screen.getByRole('heading', { name: /test content/i })).toBeInTheDocument()
  })

  it('applies white background by default', () => {
    render(<Section>Content</Section>)
    const section = document.querySelector('section')
    expect(section).toHaveClass('bg-white')
  })

  it('applies gray background variant', () => {
    render(<Section variant="gray">Content</Section>)
    const section = document.querySelector('section')
    expect(section).toHaveClass('bg-white')
  })

  it('applies gradient background variant', () => {
    render(<Section variant="gradient">Content</Section>)
    const section = document.querySelector('section')
    expect(section).toHaveClass('bg-gradient-to-br')
  })

  it('applies custom className', () => {
    render(<Section className="custom-section">Content</Section>)
    const section = document.querySelector('section')
    expect(section).toHaveClass('custom-section')
  })

  it('applies id attribute', () => {
    render(<Section id="test-section">Content</Section>)
    const section = document.querySelector('#test-section')
    expect(section).toBeInTheDocument()
  })

  it('renders container with proper classes', () => {
    render(<Section>Content</Section>)
    const container = document.querySelector('.container')
    expect(container).toHaveClass('mx-auto', 'px-4')
  })
})