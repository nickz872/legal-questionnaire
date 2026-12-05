import { useState } from 'react';
import type { FormEvent } from 'react';
import { db } from '../lib/supabase';
export function Login() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function send(event: FormEvent) {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      const { error } = await db().auth.signInWithOtp({ email: email.trim(), options: { emailRedirectTo: window.location.origin } });
      if (error) throw error;
      setMessage('Check your email for a sign-in link. Open it in this same browser.');
    } catch { setMessage('Unable to send a sign-in link. Please try again or contact the administrator.'); }
    finally { setBusy(false); }
  }
  return <section className="panel"><h2>Sign in</h2><p>Use your authorized email address to access the questionnaire.</p><form onSubmit={send}><label htmlFor="email">Email address</label><input id="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)}/><button disabled={busy}>{busy ? 'Sending…' : 'Send sign-in link'}</button></form><p role="status">{message}</p></section>;
}
