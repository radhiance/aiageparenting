export const trackEvent = (eventName: string, data?: Record<string, any>) => {
  // In production, this connects to Mixpanel/GA4/Meta Pixel
  // if (process.env.NODE_ENV !== 'production') {
  //   console.log(`[Analytics] ${eventName}`, data || '')
  // }
  console.log(`[Analytics] ${eventName}`, data || '')
}

export const analytics = {
  trackProfileStarted: () => trackEvent('Profile Started'),
  trackProfileCompleted: () => trackEvent('Profile Completed'),
  trackQuizStarted: () => trackEvent('Quiz Started'),
  trackQuestionAnswered: (qId: string) => trackEvent('Question Answered', { questionId: qId }),
  trackQuizAbandoned: (lastQuestion: number) => trackEvent('Quiz Abandoned', { lastQuestion }),
  trackQuizCompleted: () => trackEvent('Quiz Completed'),
  trackReportViewed: (status: string) => trackEvent('Report Viewed', { status }),
  trackBookingOpened: () => trackEvent('Booking Opened'),
  trackWhatsAppClick: () => trackEvent('WhatsApp Clicked'),
  trackCallbackRequested: () => trackEvent('Callback Requested')
}
