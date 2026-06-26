import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

const LoginPage = () => {
  const { login } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: 'admin@erp.com', password: 'admin123' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) {
      setError('Please fill in all fields');
      return;
    }
    const result = await login(form.email, form.password);
    if (result.success) navigate('/');
    else setError(result.error);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="glass-strong w-full max-w-md rounded-3xl p-8 text-white">
        <p className="text-sm uppercase tracking-[0.35em] text-blue-300">ERP Management</p>
        <h1 className="mt-3 text-3xl font-bold">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-300">Use the demo credentials to access the dashboard.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="mb-1 block text-sm">Email</label>
            <input className="input text-slate-900 dark:text-white" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-sm">Password</label>
            <input type="password" className="input text-slate-900 dark:text-white" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          {error && <p className="text-sm text-rose-300">{error}</p>}
          <button className="btn-primary w-full">Login</button>
        </form>
        <div className="mt-5 flex items-center justify-between text-sm text-slate-300">
          <span>Demo: admin@erp.com / admin123</span>
          <Link to="/forgot-password" className="text-blue-300 hover:text-white">Forgot Password?</Link>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
