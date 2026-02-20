import { describe, it, expect, vi, beforeEach } from 'vitest'
import { POST } from '@/app/api/contact/route'
import { NextRequest } from 'next/server'

vi.mock('@/lib/hubspot', () => ({
  createHubSpotContact: vi.fn(),
}))

vi.mock('@/lib/google-sheets', () => ({
  appendToGoogleSheet: vi.fn(),
}))

const mockHubSpotContact = vi.mocked(await import('@/lib/hubspot'))
const mockGoogleSheets = vi.mocked(await import('@/lib/google-sheets'))

const createMockRequest = (body: unknown): NextRequest => {
  return {
    json: async () => body,
  } as NextRequest
}

const validFormData = {
  name: 'John Doe',
  email: 'john@example.com',
  company: 'Test Company',
  role: 'CEO',
  interest: 'Consulting',
  message: 'I would like to learn more about your services.',
}

describe('Contact API Route', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('POST', () => {
    it('returns 400 when required fields are missing', async () => {
      const request = createMockRequest({ name: 'John' })
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Missing required fields')
    })

    it('returns 400 when email is missing', async () => {
      const request = createMockRequest({ ...validFormData, email: '' })
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Missing required fields')
    })

    it('returns 400 when company is missing', async () => {
      const request = createMockRequest({ ...validFormData, company: '' })
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.error).toBe('Missing required fields')
    })

    it('returns 200 with success when all integrations succeed', async () => {
      mockHubSpotContact.createHubSpotContact.mockResolvedValue({
        success: true,
        contactId: '12345',
      })
      mockGoogleSheets.appendToGoogleSheet.mockResolvedValue({
        success: true,
      })

      const request = createMockRequest(validFormData)
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.message).toBe('Form submitted successfully')
      expect(data.integrations.hubspot).toBe(true)
      expect(data.integrations.googleSheets).toBe(true)
    })

    it('returns 200 when HubSpot fails but Google Sheets succeeds', async () => {
      mockHubSpotContact.createHubSpotContact.mockResolvedValue({
        success: false,
        error: 'HubSpot error',
      })
      mockGoogleSheets.appendToGoogleSheet.mockResolvedValue({
        success: true,
      })

      const request = createMockRequest(validFormData)
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.integrations.hubspot).toBe(false)
      expect(data.integrations.googleSheets).toBe(true)
    })

    it('returns 200 when Google Sheets fails but HubSpot succeeds', async () => {
      mockHubSpotContact.createHubSpotContact.mockResolvedValue({
        success: true,
        contactId: '12345',
      })
      mockGoogleSheets.appendToGoogleSheet.mockResolvedValue({
        success: false,
        error: 'Google Sheets error',
      })

      const request = createMockRequest(validFormData)
      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.success).toBe(true)
      expect(data.integrations.hubspot).toBe(true)
      expect(data.integrations.googleSheets).toBe(false)
    })

    it('returns 500 when request body is invalid JSON', async () => {
      const request = {
        json: async () => {
          throw new Error('Invalid JSON')
        },
      } as NextRequest

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(500)
      expect(data.error).toBe('Internal server error')
    })

    it('calls HubSpot with correct data', async () => {
      mockHubSpotContact.createHubSpotContact.mockResolvedValue({
        success: true,
        contactId: '12345',
      })
      mockGoogleSheets.appendToGoogleSheet.mockResolvedValue({
        success: true,
      })

      const request = createMockRequest(validFormData)
      await POST(request)

      expect(mockHubSpotContact.createHubSpotContact).toHaveBeenCalledWith(validFormData)
    })

    it('calls Google Sheets with correct data', async () => {
      mockHubSpotContact.createHubSpotContact.mockResolvedValue({
        success: true,
        contactId: '12345',
      })
      mockGoogleSheets.appendToGoogleSheet.mockResolvedValue({
        success: true,
      })

      const request = createMockRequest(validFormData)
      await POST(request)

      expect(mockGoogleSheets.appendToGoogleSheet).toHaveBeenCalledWith(validFormData)
    })
  })
})