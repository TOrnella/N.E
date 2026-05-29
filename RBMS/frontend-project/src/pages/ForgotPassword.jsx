import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthShell from '../components/AuthShell';
import api from '../api/client';

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [msg, setMsg] = useState(''); const [err, setErr] = useState('');

  const requestToken = async (e) => {
    e.preventDefault(); setErr(''); setMsg('');
    try {
      const { data } = await api.post('/auth/forgot-password', { email });
      setMsg(`Reset token issued. (Demo) Token: ${data.resetToken}`);
      setToken(data.resetToken); setStep(2);
    } catch (e) { setErr(e.response?.data?.message || 'Request failed'); }
  };

  const resetPassword = async (e) => {
    e.preventDefault(); setErr(''); setMsg('');
    if (newPassword.length < 6) return setErr('Password must be at least 6 characters.');
    try {
      await api.post('/auth/reset-password', { token, newPassword });
      setMsg('Password updated. You can now sign in.');
      setStep(3);
    } catch (e) { setErr(e.response?.data?.message || 'Reset failed'); }
  };

  return (
    <AuthShell title="Forgot password?" subtitle="We'll help you get back in."
      footer={<Link to="/login" className="text-brand font-semibold">Back to sign in</Link>}>
      {step === 1 && (
        <form onSubmit={requestToken} className="space-y-4">
          <div><label className="label">Account email</label>
            <input className="input" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required/></div>
          {err && <div className="text-sm text-red-600">{err}</div>}
          <button className="btn-primary w-full">Send reset token</button>
        </form>
      )}
      {step === 2 && (
        <form onSubmit={resetPassword} className="space-y-4">
          {msg && <div className="text-xs bg-brand/10 text-brand-dark p-3 rounded-lg break-all">{msg}</div>}
          <div><label className="label">Reset token</label>
            <input className="input" value={token} onChange={(e)=>setToken(e.target.value)} required/></div>
          <div><label className="label">New password</label>
            <input className="input" type="password" value={newPassword} onChange={(e)=>setNewPassword(e.target.value)} required/></div>
          {err && <div className="text-sm text-red-600">{err}</div>}
          <button className="btn-primary w-full">Update password</button>
        </form>
      )}
      {step === 3 && (
        <div className="space-y-4">
          <div className="text-sm bg-green-50 text-green-700 p-3 rounded-lg">{msg}</div>
          <Link to="/login" className="btn-primary w-full">Go to sign in</Link>
        </div>
      )}
    </AuthShell>
  );
}
