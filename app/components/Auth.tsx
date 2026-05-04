import { useEffect, useState } from 'react';
import { supabase } from '../services/supabaseClient';
import { toast } from 'sonner';
import { Mail, LogIn, LogOut, ShieldCheck, Loader2 } from 'lucide-react';

interface AuthProps {
  onSuccess?: () => void;
}

export function Auth({ onSuccess }: AuthProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const e = data.session?.user?.email ?? null;
      setUserEmail(e);
    });

    const { data: sub } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const e = session?.user?.email ?? null;
      setUserEmail(e);
      if (session && onSuccess) onSuccess();
    });
    return () => {
      sub.subscription.unsubscribe();
    };
  }, [onSuccess]);

  const signInWithEmail = async () => {
    if (!email) {
      toast.error('Please enter your email');
      return;
    }
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: window.location.origin,
        },
      });
      if (error) throw error;
      toast.success('Magic link sent to your email');
      setEmail('');
    } catch (err: any) {
      toast.error('Sign-in failed', { description: err.message ?? String(err) });
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (error) throw error;
    } catch (err: any) {
      setLoading(false);
      toast.error('Google sign-in failed', { description: err.message ?? String(err) });
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      toast.success('Signed out');
    } catch (err: any) {
      toast.error('Sign-out failed', { description: err.message ?? String(err) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-6 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl text-gray-900">Sign in or Sign up</h2>
            <p className="text-sm text-gray-600">Use email magic link or Google</p>
          </div>
        </div>

        {userEmail ? (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-900">
            Signed in as <span className="font-medium">{userEmail}</span>
          </div>
        ) : (
          <div className="space-y-3">
            <label className="block text-sm text-gray-700">Email address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 outline-none"
              />
            </div>
            <button
              onClick={signInWithEmail}
              disabled={loading}
              className="w-full px-4 py-2 bg-emerald-600 text-white rounded-lg hover:shadow-lg hover:shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
              Send Magic Link
            </button>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-500">or</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <button
              onClick={signInWithGoogle}
              disabled={loading}
              className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-4 h-4"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12 c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20 s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,16.108,18.961,14,24,14c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657 C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.129,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.191l-6.209-5.254C29.129,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946 l-6.563,5.054C9.482,39.738,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-3.997,5.555c0.001-0.001,0.002-0.001,0.003-0.002 l6.209,5.254C36.946,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
              Continue with Google
            </button>
          </div>
        )}

        <div className="pt-2">
          {userEmail ? (
            <button
              onClick={signOut}
              disabled={loading}
              className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          ) : (
            <p className="text-xs text-gray-500 text-center">
              By continuing you agree to our terms and privacy policy.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
