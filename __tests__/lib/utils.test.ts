import { describe, it, expect } from 'vitest'
import { cn, formatDate } from '@/lib/utils'

describe('Utils', () => {
  describe('cn', () => {
    it('merges class names correctly', () => {
      const result = cn('foo', 'bar')
      expect(result).toBe('foo bar')
    })

    it('handles conditional classes', () => {
      const result = cn('base', true && 'included', false && 'excluded')
      expect(result).toBe('base included')
    })

    it('handles undefined values', () => {
      const result = cn('base', undefined)
      expect(result).toBe('base')
    })

    it('handles null values', () => {
      const result = cn('base', null)
      expect(result).toBe('base')
    })

    it('merges tailwind classes correctly', () => {
      const result = cn('px-4 py-2', 'px-6')
      expect(result).toBe('py-2 px-6')
    })

    it('handles object notation', () => {
      const result = cn({ active: true, disabled: false })
      expect(result).toBe('active')
    })

    it('handles array of classes', () => {
      const result = cn(['class1', 'class2'])
      expect(result).toBe('class1 class2')
    })

    it('handles complex combinations', () => {
      const result = cn(
        'base-class',
        'text-sm',
        { 'font-bold': true },
        ['px-4', 'py-2'],
        false && 'hidden'
      )
      expect(result).toContain('base-class')
      expect(result).toContain('text-sm')
      expect(result).toContain('font-bold')
      expect(result).toContain('px-4')
      expect(result).toContain('py-2')
      expect(result).not.toContain('hidden')
    })
  })

  describe('formatDate', () => {
    it('formats ISO date string correctly', () => {
      const date = new Date(2024, 0, 15)
      const result = formatDate(date)
      expect(result).toBe('January 15, 2024')
    })

    it('formats Date object correctly', () => {
      const date = new Date(2024, 5, 20)
      const result = formatDate(date)
      expect(result).toBe('June 20, 2024')
    })

    it('handles different date formats', () => {
      const date = new Date(2024, 2, 10)
      const result = formatDate(date)
      expect(result).toBe('March 10, 2024')
    })

    it('handles end of year dates', () => {
      const date = new Date(2024, 11, 31)
      const result = formatDate(date)
      expect(result).toBe('December 31, 2024')
    })

    it('handles beginning of year dates', () => {
      const date = new Date(2024, 0, 1)
      const result = formatDate(date)
      expect(result).toBe('January 1, 2024')
    })
  })
})