import { useState } from 'react';
import { useApp } from '../context/AppContext';

const ProfilePage = () => {
  const { data, updateProfile } = useApp();
  const [form, setForm] = useState(data.profile);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(form);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="page-title">Profile</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage your account details and profile preferences.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[320px,1fr]">
        <div className="glass rounded-3xl p-6 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-3xl font-bold text-white">{form.name?.charAt(0)}</div>
          <h3 className="mt-4 text-xl font-bold">{form.name}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{form.role}</p>
          <div className="mt-6 space-y-3 text-left">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70"><p className="text-xs text-slate-500">Email</p><p className="mt-1 text-sm font-medium">{form.email}</p></div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70"><p className="text-xs text-slate-500">Phone</p><p className="mt-1 text-sm font-medium">{form.phone}</p></div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="glass rounded-3xl p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div><label className="mb-1 block text-sm font-medium">Name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><label className="mb-1 block text-sm font-medium">Role</label><input className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} /></div>
            <div><label className="mb-1 block text-sm font-medium">Email</label><input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div><label className="mb-1 block text-sm font-medium">Phone</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          </div>
          <div className="mt-6 flex justify-end"><button className="btn-primary">Save Profile</button></div>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
