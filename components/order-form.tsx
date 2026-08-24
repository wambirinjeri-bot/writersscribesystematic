'use client'

import { useFormStatus } from 'react-dom'

function SubmitButton() {
  const { pending } = useFormStatus()
  return <button className="button button-primary form-submit" disabled={pending}>{pending ? 'Sending brief...' : 'Submit brief'} <span>→</span></button>
}

export function OrderForm({ action }: { action: (formData: FormData) => void }) {
  return <form className="order-form" action={action}>
    <div className="form-heading"><span className="eyebrow">New project</span><h2>Shape the<br /><em>brief.</em></h2><p>Share the essentials. A specialist will review your request and confirm scope, pricing, and next steps.</p></div>
    <label>Service<select name="service" defaultValue="Writing support"><option>Writing support</option><option>Research guidance</option><option>Presentation design</option><option>Exam preparation</option></select></label>
    <label>Project title<input name="title" required placeholder="e.g. Sociology dissertation chapter" /></label>
    <div className="form-two"><label>Deadline<input name="deadline" type="date" required /></label><label>Academic level<select name="level"><option>Undergraduate</option><option>Postgraduate</option><option>Professional</option></select></label></div>
    <label>Project brief<textarea name="notes" required minLength={20} rows={6} placeholder="What do you need help with? Include goals, requirements, and any context we should know." /></label>
    <div className="upload-note"><span>+</span><div><strong>Reference files</strong><small>File upload can be added once your project is accepted.</small></div></div>
    <SubmitButton />
  </form>
}
