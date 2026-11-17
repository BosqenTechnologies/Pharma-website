'use client';
import { useState } from 'react';
import { contact } from '@/content/contact';
import { expertise } from '@/content/expertise';
import type { ContactFields } from '@/types/content';
export function ContactForm({ initialMessage = '', initialArea = '' }: {
    initialMessage?: string;
    initialArea?: string;
}) { const [done, setDone] = useState(false); const [error, setError] = useState(false); const c = contact.form; return <form className="contact-form" onChange={() => { setDone(false); setError(false); }} onSubmit={e => { e.preventDefault(); const data = new FormData(e.currentTarget); const values = Object.fromEntries(data) as unknown as ContactFields; if (![values.name, values.company, values.email, values.interest, values.message].every(v => v?.trim())) {
    setError(true);
    return;
} setError(false); setDone(true); }}><h2>{c.title}</h2><p className="fine-print">{c.note}</p><div className="form-grid">{(['name', 'company', 'email', 'phone'] as const).map(key => <label key={key}>{c.labels[key]}<input name={key} type={key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text'} autoComplete={{ name: 'name', company: 'organization', email: 'email', phone: 'tel' }[key]} required={key !== 'phone'} maxLength={200}/></label>)}</div><label>{c.labels.interest}<select name="interest" defaultValue={expertise.some(e => e.title === initialArea) ? initialArea : ''} required><option disabled value="">{c.select}</option>{expertise.map(e => <option key={e.id}>{e.title}</option>)}<option>{c.other}</option></select></label><label>{c.labels.message}<textarea name="message" defaultValue={initialMessage} rows={6} maxLength={3000} required/></label>{error && <p className="error" role="alert">{c.error}</p>}{done && <div className="demo-success" role="status">{c.success}</div>}<button className="button" type="submit">{c.submit}<span aria-hidden="true">↗</span></button><p className="fine-print">{c.required}</p></form>; }
