/**
 * Formats booking details into a WhatsApp message
 * @param {Object} bookingData - The booking form data
 * @returns {string} - Formatted message string
 */
export const formatBookingMessage = (bookingData) => {
  const {
    name = '',
    email = '',
    datetime = '',
    destination = '',
    message = ''
  } = bookingData

  const destinationNames = {
    1: 'Thailand',
    2: 'Indonesia',
    3: 'Malaysia',
    'Thailand': 'Thailand',
    'Indonesia': 'Indonesia',
    'Malaysia': 'Malaysia'
  }

  const destinationName = destinationNames[destination] || destination || 'Not specified'

  // Format datetime from ISO format (YYYY-MM-DDTHH:mm) to readable format
  let formattedDateTime = datetime || 'Not provided'
  if (datetime) {
    try {
      const date = new Date(datetime)
      if (!isNaN(date.getTime())) {
        formattedDateTime = date.toLocaleString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      }
    } catch (e) {
      // If formatting fails, use the original value
      formattedDateTime = datetime
    }
  }

  let messageText = `*New Travel Booking Request*\n\n`
  messageText += `*Name:* ${name || 'Not provided'}\n`
  messageText += `*Email:* ${email || 'Not provided'}\n`
  messageText += `*Date & Time:* ${formattedDateTime}\n`
  messageText += `*Destination:* ${destinationName}\n`
  
  if (message) {
    messageText += `\n*Special Request:*\n${message}`
  }

  messageText += `\n\nThank you!`

  return messageText
}

/**
 * Formats contact form details into a WhatsApp message
 * @param {Object} contactData - The contact form data
 * @returns {string} - Formatted message string
 */
export const formatContactMessage = (contactData) => {
  const {
    name = '',
    email = '',
    subject = '',
    message = ''
  } = contactData

  let messageText = `*New Contact Form Message*\n\n`
  messageText += `*Name:* ${name || 'Not provided'}\n`
  messageText += `*Email:* ${email || 'Not provided'}\n`
  
  if (subject) {
    messageText += `*Subject:* ${subject}\n`
  }
  
  if (message) {
    messageText += `\n*Message:*\n${message}`
  }

  messageText += `\n\nThank you!`

  return messageText
}

/**
 * Opens WhatsApp with pre-filled booking message
 * @param {Object} bookingData - The booking form data
 * @param {string} phoneNumber - WhatsApp phone number (default from WhatsAppButton)
 */
export const openWhatsAppWithBooking = (bookingData, phoneNumber = '971567500586') => {
  const message = formatBookingMessage(bookingData)
  const encodedMessage = encodeURIComponent(message)
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
  
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
}

/**
 * Opens WhatsApp with pre-filled contact message
 * @param {Object} contactData - The contact form data
 * @param {string} phoneNumber - WhatsApp phone number (default from WhatsAppButton)
 */
export const openWhatsAppWithContact = (contactData, phoneNumber = '971567500586') => {
  const message = formatContactMessage(contactData)
  const encodedMessage = encodeURIComponent(message)
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
  
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
}

