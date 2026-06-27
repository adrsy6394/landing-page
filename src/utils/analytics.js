/**
 * Utility function to track user interactions and conversions (e.g. Google Tag Manager dataLayer push, console logging)
 * @param {string} eventName - Name of the action or conversion event
 * @param {object} eventData - Optional payload containing event parameters
 */
export function trackEvent(eventName, eventData = {}) {
  // Console logging for verification
  console.log(`[Analytics] Track Event: ${eventName}`, eventData)

  // GTM / GA4 standard dataLayer push
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: eventName,
      timestamp: new Date().toISOString(),
      ...eventData
    })
  }
}
