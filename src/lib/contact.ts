export const CONTACT_EMAIL = 'venditurex@gmail.com'

// This public, browser-facing key must be issued for CONTACT_EMAIL.
// Never fall back to a legacy key: it may deliver to a different mailbox.
export const CONTACT_KEY = (import.meta.env.VITE_VENDITURE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim()

export function inquiryMailto(subject: string, body: string) {
  return 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}
