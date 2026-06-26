import { useState } from 'react';
import { useApp } from '../context/AppContext';

const SettingsPage = () => {
  const { data, updateSettings, theme } = useApp();
  const [form, setForm] = useState({ ...data.settings, theme });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings(form);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="page-title">Settings</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Institute information, theme switch, logo upload UI, and notifications.</p>
      </div>
      <form onSubmit={handleSubmit} className="grid gap-6 xl:grid-cols-2">
        <div className="glass rounded-3xl p-6 space-y-4">
          <h3 className="text-lg font-bold">Institute Information</h3>
          <input className="input" placeholder="Institute Name" value={form.instituteName} onChange={(e) => setForm({ ...form, instituteName: e.target.value })} />
          <input className="input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="input" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <textarea className="input min-h-28" placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </div>
        <div className="glass rounded-3xl p-6 space-y-4">
          <h3 className="text-lg font-bold">Appearance & Notifications</h3>
          <div>
            <label className="mb-1 block text-sm font-medium">Theme</label>
            <select className="input" value={form.theme} onChange={(e) => setForm({ ...form, theme: e.target.value })}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Logo Upload UI</label>
            <input className="input" type="text" placeholder="Paste logo URL" value={form.logo} onChange={(e) => setForm({ ...form, logo: e.target.value })} />
          </div>
          <label className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <span className="font-medium">Notification Settings</span>
            <input type="checkbox" checked={form.notifications} onChange={(e) => setForm({ ...form, notifications: e.target.checked })} />
          </label>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <p className="font-medium">Change Password UI</p>
            <div className="mt-3 grid gap-3">
              <input className="input" type="password" placeholder="Current Password" />
              <input className="input" type="password" placeholder="New Password" />
              <input className="input" type="password" placeholder="Confirm New Password" />
            </div>
          </div>
          <div className="flex justify-end">
            <button className="btn-primary">Save Settings</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SettingsPage;
