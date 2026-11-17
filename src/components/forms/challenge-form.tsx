'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { home } from '@/content/home';
import { Arrow } from '@/components/ui/primitives';
export function ChallengeForm() { const [value, setValue] = useState(''); const [error, setError] = useState(false); const router = useRouter(); const c = home.challenge; return <form className="challenge-form" onSubmit={e => { e.preventDefault(); if (!value.trim()) {
    setError(true);
    return;
} router.push(`/contact?challenge=${encodeURIComponent(value.trim())}`); }}><label className="sr-only" htmlFor="challenge">{c.label}</label><div className="challenge-input"><textarea id="challenge" rows={2} maxLength={3000} value={value} onChange={e => { setValue(e.target.value); setError(false); }} placeholder={c.placeholder} aria-invalid={error} aria-describedby="challenge-note"/><button className="button" type="submit">{c.submit}<Arrow /></button></div><div className="prompt-chips">{c.prompts.map(p => <button type="button" key={p} onClick={() => { setValue(p); setError(false); }}>{p}<span aria-hidden="true">+</span></button>)}</div><p id="challenge-note" className={`fine-print ${error ? 'error' : ''}`} role={error ? 'alert' : undefined}>{error ? c.error : c.note}</p></form>; }
