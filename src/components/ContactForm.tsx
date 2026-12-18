import { useState, type FormEvent } from 'react'
import { CONTACT_EMAIL, CONTACT_KEY, inquiryMailto } from '../lib/contact'
import { inquiryError } from '../lib/inquiryValidation'

const NEEDS = ['Short-form ads', 'Product demos', 'Social content', 'Creative concepts']

export default function ContactForm() {
  const [sending, setSending] = useState(false)
  const [checking, setChecking] = useState(false)
  const [status, setStatus] = useState({ msg: '', cls: '' })
  const [draft, setDraft] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending || checking) return
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('botcheck')) return
    setChecking(true)
    setStatus({ msg: '', cls: '' })
    const error = await inquiryError(data).catch(() => 'Couldn’t check the form. Try again or email us directly.')
    setChecking(false)
    if (error) { setStatus({ msg: error, cls: 'err' }); return }
    const subject = 'Content inquiry from The Now Designs'
    const body = Array.from(data.entries())
      .filter(([key, value]) => key !== 'botcheck' && String(value).trim())
      .map(([key, value]) => key + ': ' + String(value))
      .join('\r\n\r\n')
    const mail = inquiryMailto(subject, body)
    setDraft(mail)
    if (!CONTACT_KEY) {
      window.location.href = mail
      setStatus({ msg: 'Your email draft is ready. Send it from your email app.', cls: '' })
      return
    }
    setSending(true)
    setStatus({ msg: '', cls: '' })
    try {
      data.set('access_key', CONTACT_KEY)
      data.set('subject', subject)
      data.set('from_name', 'The Now Designs website')
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { Accept: 'application/json' }, body: data,
      })
      const result = await r.json()
      if (!r.ok || !result.success) throw new Error('Submission failed')
      form.reset()
      setDraft('')
      setStatus({ msg: 'Thanks. Your inquiry was sent.', cls: 'ok' })
    } catch {
      setStatus({ msg: 'The form didn’t send. You can open your email draft instead.', cls: 'err' })
    } finally {
      setSending(false)
    }
  }

  return (
    <form id="tnd-form" onSubmit={onSubmit}>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />
      <div className="form-row">
        <div className="field"><label htmlFor="f-name">Name</label><input id="f-name" name="Name" type="text" autoComplete="name" required maxLength={100} /></div>
        <div className="field"><label htmlFor="f-company">Company</label><input id="f-company" name="Company" type="text" autoComplete="organization" required maxLength={100} /></div>
      </div>
      <div className="field"><label htmlFor="f-email">Email</label><input id="f-email" name="email" type="email" autoComplete="email" required maxLength={150} /></div>
      <div className="field">
        <label htmlFor="f-need">What are you making?</label>
        <select id="f-need" name="Project type" defaultValue="" required><option value="" disabled>Choose a content format</option>{NEEDS.map(n => <option key={n}>{n}</option>)}</select>
      </div>
      <div className="field"><label htmlFor="f-msg">Tell us about the project</label><textarea id="f-msg" name="Message" placeholder="What are you promoting, and when do you need it?" required maxLength={1200} /></div>
      <button type="submit" className="btn btn--cherry btn--lg" disabled={sending || checking}><span className="btn__label">{checking ? 'Checking…' : sending ? 'Sending…' : CONTACT_KEY ? 'Send inquiry' : 'Open email draft'}</span> <span className="arrow">→</span></button>
      <p className="form-note">{CONTACT_KEY ? 'Share a few details and we can suggest a first cut.' : 'This opens your email app. Nothing is sent until you hit Send.'}</p>
      <p className={'form-status ' + status.cls} role="status" aria-live="polite">{status.msg}</p>
      {draft && <a href={draft}>Open your draft again</a>}
      <noscript><a href={'mailto:' + CONTACT_EMAIL}>Email us directly</a></noscript>
    </form>
  )
}
