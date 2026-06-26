import { Link } from 'react-router-dom';
import { useState } from 'react';

const ForgotPasswordPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-4">
      <div className="glass-strong w-full max-w-md rounded-3xl p-8 text-white">
        <h1 className="text-3xl font-bold">Forgot Password</h1>
        <p className="mt-2 text-sm text-slate-300">This is a frontend demo flow. Submit your email to simulate reset instructions.</p>
        {!submitted ? (
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="mt-6 space-y-4">
            <input className="input text-slate-900 dark:text-white" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="btn-primary w-full">Send Reset Link</button>
          </form>
        ) : (
          <div className="mt-6 rounded-2xl bg-emerald-500/20 p-4 text-sm text-emerald-200">Password reset instructions have been simulated for {email || 'your email'}.</div>
        )}
        <Link to="/login" className="mt-6 inline-block text-sm text-blue-300 hover:text-white">Back to login</Link>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
