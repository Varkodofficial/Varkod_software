
const { Resend } = require('resend')

// Read and validate environment variables
const RESEND_API_KEY = process.env.RESEND_API_KEY?.trim()
const RESEND_TEST_TO = process.env.RESEND_TEST_TO?.trim()

const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL?.trim() ||
  'VARKOD Website <onboarding@resend.dev>'

if (!RESEND_API_KEY) {
  throw new Error('RESEND_API_KEY is missing.')
}

if (!RESEND_TEST_TO) {
  throw new Error('RESEND_TEST_TO is missing.')
}

// Initialize Resend
const resend = new Resend(RESEND_API_KEY)

// Send contact enquiry
async function sendContactEmail({
  name,
  email,
  phone,
  subject,
  message,
}) {
  try {
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [RESEND_TEST_TO],
      replyTo: email,

      subject: `Website enquiry: ${subject}`,

      text: [
        'New enquiry received through the VARKOD website.',
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || '-'}`,
        `Subject: ${subject}`,
        '',
        'Message:',
        message,
      ].join('\n'),
    })

    if (error) {
      console.error('Resend API returned an error:', error)
      throw new Error(
        error.message || 'Resend failed to send the email.'
      )
    }

    if (!data?.id) {
      throw new Error('Resend did not return an email ID.')
    }

    console.log('Contact email sent successfully:', data.id)

    return data
  } catch (error) {
    console.error('Contact email delivery error:', error)
    throw error
  }
}

// Verify required configuration
async function verifyEmailConnection() {
  if (!RESEND_API_KEY) {
    throw new Error('RESEND_API_KEY is missing.')
  }

  if (!RESEND_TEST_TO) {
    throw new Error('RESEND_TEST_TO is missing.')
  }

  console.log('Resend environment configuration is present.')

  return true
}

module.exports = {
  sendContactEmail,
  verifyEmailConnection,
}
