import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabase';
import CatalogEditor from './CatalogEditor';

const messages = {
  checking: ['Checking access...', 'அனுமதி சரிபார்க்கப்படுகிறது…'],
  config: ['Supabase is not configured.', 'Supabase அமைக்கப்படவில்லை.'],
  login: ['Sign in with your family Google account.', 'உங்கள் குடும்ப Google கணக்கில் உள்நுழையவும்.'],
  denied: ['This account has no editing access.', 'இந்தக் கணக்கிற்கு மாற்றம் செய்ய அனுமதி இல்லை.'],
  error: ['Could not verify access. Please retry.', 'அனுமதியைச் சரிபார்க்க முடியவில்லை. மீண்டும் முயலவும்.'],
  verified: ['Family account verified.', 'குடும்பக் கணக்கு சரிபார்க்கப்பட்டது.'],
  failed: ['Google sign-in failed. Try again.', 'Google உள்நுழைவு தோல்வியடைந்தது. மீண்டும் முயலவும்.'],
  logout: ['Sign out failed. Please retry.', 'வெளியேற முடியவில்லை. மீண்டும் முயலவும்.'],
};

export default function AdminLogin() {
  const [status, setStatus] = useState('checking');
  const [tamil, setTamil] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setStatus('config');
      return;
    }
    let current = true;
    async function check() {
      const { data, error } = await supabase.auth.getSession();
      if (!current) return;
      if (error || !data.session) {
        setStatus('login');
        return;
      }
      setSignedIn(true);
      const result = await supabase.rpc('can_edit_catalog');
      if (!current) return;
      if (result.error) setStatus('error');
      else setStatus(result.data === true ? 'verified' : 'denied');
    }
    check().catch(() => { if (current) setStatus('error'); });
    const { data } = supabase.auth.onAuthStateChange(event => {
      if (event === 'SIGNED_OUT') {
        current = false;
        setStatus('login');
        setSignedIn(false);
      }
    });
    return () => { current = false; data.subscription.unsubscribe(); };
  }, []);

  async function login() {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin + '/admin', queryParams: { prompt: 'select_account' } },
      });
      if (error) throw error;
    } catch {
      setStatus('failed');
    }
  }

  async function logout() {
    const { error } = await supabase.auth.signOut({ scope: 'local' });
    if (!error) window.location.replace('/admin');
    else setStatus('logout');
  }

  return (
    <main className="min-h-screen grid place-items-center bg-neutral-950 px-4">
      <section lang={tamil ? 'ta' : 'en'} className={'min-w-0 w-full text-center rounded-xl border border-neutral-700 p-4 sm:p-8 ' + (status === 'verified' ? 'max-w-3xl' : 'max-w-sm')}>
        <button className="block ml-auto text-green-300 py-2" onClick={() => setTamil(!tamil)}>{tamil ? 'English' : 'தமிழ்'}</button>
        <img className="w-16 mx-auto rounded-full" src="/logo.jpg" alt="" />
        <h1 className="mt-4 text-xl font-semibold">Nammalvar Eyarkaiyagam</h1>
        <p role="status" className="my-5 text-neutral-300">{messages[status][Number(tamil)]}</p>
        {supabase && status !== 'checking' && <button className="w-full py-3 bg-green-700 rounded-lg" onClick={signedIn ? logout : login}>
          {signedIn ? (tamil ? 'வெளியேறு' : 'Sign out') : (tamil ? 'Google மூலம் உள்நுழையவும்' : 'Sign in with Google')}
        </button>}
        <Link className="block mt-6 text-green-400" to="/">{tamil ? 'கடைக்குத் திரும்பு' : 'Return to store'}</Link>
        {status === 'verified' && <CatalogEditor tamil={tamil} />}
      </section>
    </main>
  );
}
