import { google } from 'googleapis'

const sheets = google.sheets('v4')

export interface ContactFormData {
  name: string
  email: string
  company: string
  role: string
  interest: string
  message: string
}

const SHEET_HEADERS = ['Timestamp', 'Full Name', 'Email', 'Company', 'Role', 'Interest', 'Message']

async function ensureHeaders(spreadsheetId: string, apiKey: string): Promise<void> {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: 'Sheet1!A1:G1',
    key: apiKey,
  })

  if (!response.data.values || response.data.values.length === 0) {
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Sheet1!A1:G1',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [SHEET_HEADERS],
      },
      key: apiKey,
    })
  }
}

export async function appendToGoogleSheet(data: ContactFormData): Promise<{ success: boolean; error?: string }> {
  try {
    const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID
    const apiKey = process.env.GOOGLE_SHEETS_API_KEY

    if (!spreadsheetId || !apiKey) {
      console.warn('Google Sheets: Missing credentials, skipping')
      return { success: false, error: 'Google Sheets not configured' }
    }

    await ensureHeaders(spreadsheetId, apiKey)

    const timestamp = new Date().toISOString()

    const values = [[
      timestamp,
      data.name,
      data.email,
      data.company,
      data.role,
      data.interest,
      data.message,
    ]]

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Sheet1!A:G',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values,
      },
      key: apiKey,
    })

    return { success: true }
  } catch (error: unknown) {
    console.error('Google Sheets error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Failed to append to sheet'
    return {
      success: false,
      error: errorMessage,
    }
  }
}

export default sheets
