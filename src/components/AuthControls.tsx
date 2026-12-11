import { useState } from 'react';
import { LogIn, LogOut, UserRound, X } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { supabase } from '../lib/supabase';

export default function AuthControls() {
  const { user, loading, configured } = useAuth();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function submit() {
    if (!supabase || !email.trim() || password.length < 8) {
      setMessage('Enter a valid email and a password with at least 8 characters.');
      return;
    }
    setBusy(true); setMessage('');
    const result = mode === 'signup'
      ? await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: new URL(import.meta.env.BASE_URL, window.location.origin).toString() } })
      : await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (result.error) { setMessage(result.error.message); return; }
    if (mode === 'signup' && !result.data.session) {
      setMessage('Account created. Check your email to confirm your address, then sign in.');
    } else { setOpen(false); setPassword(''); }
  }

  async function signOut() {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    setMessage(error ? error.message : 'Signed out.');
  }

  if (!configured) return <span className="auth-status" title="Add Supabase URL and publishable key to enable accounts">LOCAL MODE · ACCOUNTS NOT CONFIGURED</span>;

  return <>
    {user ? <div className="auth-signed-in"><span><UserRound size={14} /> {user.email}</span><button className="auth-action" onClick={signOut}><LogOut size={14} /> Sign out</button></div>
      : <button className="auth-action" disabled={loading} onClick={() => { setOpen(true); setMessage(''); }}><LogIn size={14} /> {loading ? 'Loading…' : 'Athlete sign in'}</button>}
    {open && <div className="overlay" onClick={() => setOpen(false)}>
      <div className="modal auth-modal" onClick={event => event.stopPropagation()}>
        <button className="close" onClick={() => setOpen(false)} aria-label="Close"><X /></button>
        <small className="eyebrow">KETTLE CULTURE ACCOUNT</small>
        <h2>{mode === 'signup' ? 'CREATE YOUR ATHLETE ACCOUNT' : 'WELCOME BACK, ATHLETE'}</h2>
        <p className="fine">Your account lets you access your training records across devices.</p>
        <label>Email address<input type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} /></label>
        <label>Password<input type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={event => setPassword(event.target.value)} /></label>
        {message && <p className="auth-message" role="status">{message}</p>}
        <button className="primary full" disabled={busy} onClick={submit}>{busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Sign in'}</button>
        <button className="auth-switch" onClick={() => { setMode(mode === 'signup' ? 'signin' : 'signup'); setMessage(''); }}>{mode === 'signup' ? 'Already have an account? Sign in' : 'New athlete? Create an account'}</button>
        <p className="fine">Use a unique password. Email confirmation may be required before your first sign-in.</p>
      </div>
    </div>}
  </>;
}
