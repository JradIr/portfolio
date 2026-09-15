import { useState } from 'react'
import { email as siteEmail } from '../data/projects'

const emptyForm = { name: '', email: '', message: '' }

function validate(form) {
  const errors = {}
  const name = form.name.trim()
  const email = form.email.trim()
  const message = form.message.trim()

  if (!name) {
    errors.name = 'Enter your name.'
  } else if (name.length < 2) {
    errors.name = 'Use at least 2 characters.'
  }

  if (!email) {
    errors.email = 'Enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email.'
  }

  if (!message) {
    errors.message = 'Write a short message.'
  } else if (message.length < 10) {
    errors.message = 'Say a bit more — at least 10 characters.'
  }

  return errors
}

export default function Feedback() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')

  const canSubmit =
    status === 'idle' &&
    form.name.trim() &&
    form.email.trim() &&
    form.message.trim()

  function showError(field) {
    return Boolean(touched[field] && errors[field])
  }

  function handleChange(event) {
    const { name, value } = event.target
    const next = { ...form, [name]: value }
    setForm(next)
    if (touched[name] || errors[name]) {
      setErrors(validate(next))
    }
  }

  function handleBlur(event) {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors(validate(form))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(form)
    setTouched({ name: true, email: true, message: true })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setStatus('sending')
    const subject = encodeURIComponent('Role / project — Raven De La Rosa')
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
    )
    window.location.href = `mailto:${siteEmail}?subject=${subject}&body=${body}`
    setStatus('success')
  }

  function handleReset() {
    setForm(emptyForm)
    setErrors({})
    setTouched({})
    setStatus('idle')
  }

  return (
    <section id="feedback" className="section">
      <header className="section-header">
        <p className="section-label">04 — Message</p>
        <h2>Message</h2>
      </header>
      <p className="section-lead">
        Hiring, a project, or a question — send a note. Opens the default email app.
      </p>
      {status === 'success' ? (
        <div className="feedback-success" role="status">
          <p>Thanks — the default email app should open with the note.</p>
          <button type="button" onClick={handleReset}>
            Send another
          </button>
        </div>
      ) : (
        <form
          className="feedback-form"
          onSubmit={handleSubmit}
          noValidate
          autoComplete="on"
        >
          <label htmlFor="feedback-name">
            Name
            <input
              id="feedback-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="name"
              autoCapitalize="words"
              spellCheck="false"
              aria-invalid={showError('name')}
              aria-describedby={showError('name') ? 'feedback-name-error' : undefined}
              className={showError('name') ? 'is-invalid' : undefined}
            />
            {showError('name') && (
              <p id="feedback-name-error" className="field-error" role="alert">
                {errors.name}
              </p>
            )}
          </label>
          <label htmlFor="feedback-email">
            Email
            <input
              id="feedback-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="email"
              inputMode="email"
              spellCheck="false"
              aria-invalid={showError('email')}
              aria-describedby={showError('email') ? 'feedback-email-error' : undefined}
              className={showError('email') ? 'is-invalid' : undefined}
            />
            {showError('email') && (
              <p id="feedback-email-error" className="field-error" role="alert">
                {errors.email}
              </p>
            )}
          </label>
          <label className="feedback-message" htmlFor="feedback-message">
            Message
            <textarea
              id="feedback-message"
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="off"
              spellCheck="true"
              aria-invalid={showError('message')}
              aria-describedby={
                showError('message') ? 'feedback-message-error' : undefined
              }
              className={showError('message') ? 'is-invalid' : undefined}
            />
            {showError('message') && (
              <p id="feedback-message-error" className="field-error" role="alert">
                {errors.message}
              </p>
            )}
          </label>
          <button type="submit" disabled={!canSubmit}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        </form>
      )}
    </section>
  )
}
