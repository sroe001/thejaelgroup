import { NextRequest, NextResponse } from 'next/server'
import { createHubSpotContact } from '@/lib/hubspot'
import { appendToGoogleSheet, type ContactFormData } from '@/lib/google-sheets'

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json()

    const { name, email, company, role, interest, message } = body

    if (!name || !email || !company || !role || !interest || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const [hubSpotResult, sheetResult] = await Promise.all([
      createHubSpotContact(body),
      appendToGoogleSheet(body),
    ])

    if (!hubSpotResult.success) {
      console.error('HubSpot creation failed:', hubSpotResult.error)
    }

    if (!sheetResult.success) {
      console.error('Google Sheets append failed:', sheetResult.error)
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Form submitted successfully',
        integrations: {
          hubspot: hubSpotResult.success,
          googleSheets: sheetResult.success,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
