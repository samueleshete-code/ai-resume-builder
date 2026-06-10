export default function SettingsPage() {
  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="mb-2">
          <h2 className="text-2xl font-bold text-white mb-1">Settings</h2>
          <p className="text-slate-400 text-sm">Manage your account and preferences</p>
        </div>

        {/* Profile */}
        <SettingsCard title="Profile" subtitle="Update your personal information">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
              JD
            </div>
            <div>
              <button className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors">Change photo</button>
              <p className="text-slate-500 text-xs mt-0.5">JPG or PNG, max 2MB</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <SettingsField label="First Name" defaultValue="John" />
            <SettingsField label="Last Name" defaultValue="Doe" />
            <SettingsField label="Email" type="email" defaultValue="john@example.com" span={2} />
          </div>
          <SaveButton />
        </SettingsCard>

        {/* Subscription */}
        <SettingsCard title="Subscription" subtitle="Manage your plan and billing">
          <div className="flex items-center justify-between p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl mb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <div>
                <div className="text-white font-semibold text-sm">Pro Plan</div>
                <div className="text-indigo-300 text-xs">$9/month · Renews Jan 10, 2026</div>
              </div>
            </div>
            <button className="text-slate-400 hover:text-white text-sm transition-colors border border-white/10 hover:border-white/20 px-3 py-1.5 rounded-lg">
              Manage
            </button>
          </div>
          <button className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors">
            Upgrade to Premium →
          </button>
        </SettingsCard>

        {/* Password */}
        <SettingsCard title="Password" subtitle="Keep your account secure">
          <div className="space-y-4">
            <SettingsField label="Current Password" type="password" />
            <SettingsField label="New Password" type="password" />
            <SettingsField label="Confirm New Password" type="password" />
          </div>
          <SaveButton label="Update password" />
        </SettingsCard>

        {/* Danger zone */}
        <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-5">
          <h3 className="text-red-400 font-semibold text-sm mb-1">Danger Zone</h3>
          <p className="text-slate-500 text-xs mb-4">Permanently delete your account and all associated data.</p>
          <button className="text-red-400 hover:text-red-300 border border-red-500/30 hover:border-red-500/50 text-sm px-4 py-2 rounded-lg transition-colors">
            Delete account
          </button>
        </div>
      </div>
    </div>
  );
}

function SettingsCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#111122] border border-white/10 rounded-2xl p-5">
      <h3 className="text-white font-semibold mb-0.5">{title}</h3>
      <p className="text-slate-500 text-xs mb-4">{subtitle}</p>
      {children}
    </div>
  );
}

function SettingsField({ label, type = "text", defaultValue, span = 1 }: {
  label: string; type?: string; defaultValue?: string; span?: number;
}) {
  return (
    <div className={span === 2 ? "col-span-2" : ""}>
      <label className="block text-slate-300 text-sm font-medium mb-1.5">{label}</label>
      <input
        type={type}
        defaultValue={defaultValue}
        className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-2.5 text-slate-200 text-sm outline-none transition-colors"
      />
    </div>
  );
}

function SaveButton({ label = "Save changes" }: { label?: string }) {
  return (
    <div className="mt-4 flex justify-end">
      <button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200">
        {label}
      </button>
    </div>
  );
}
