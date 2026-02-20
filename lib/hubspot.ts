import { Client } from '@hubspot/api-client'

const hubspotClient = new Client({
  accessToken: process.env.HUBSPOT_ACCESS_TOKEN || process.env.HUBSPOT_API_KEY,
})

export interface ContactFormData {
  name: string
  email: string
  company: string
  role: string
  interest: string
  message: string
}

export async function createHubSpotContact(data: ContactFormData): Promise<{ success: boolean; contactId?: string; error?: string }> {
  const token = process.env.HUBSPOT_ACCESS_TOKEN || process.env.HUBSPOT_API_KEY
  if (!token) {
    console.warn('HubSpot: No access token configured, skipping')
    return { success: false, error: 'HubSpot not configured' }
  }

  try {
    const properties = {
      firstname: data.name.split(' ')[0],
      lastname: data.name.split(' ').slice(1).join(' ') || '',
      email: data.email,
      company: data.company,
      jobtitle: data.role,
      area_of_interest: data.interest,
      message: data.message,
    }

    const response = await hubspotClient.crm.contacts.basicApi.create({
      properties,
      associations: [],
    })

    return {
      success: true,
      contactId: response.id,
    }
  } catch (error: unknown) {
    console.error('HubSpot error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Failed to create contact'
    return {
      success: false,
      error: errorMessage,
    }
  }
}

export default hubspotClient
