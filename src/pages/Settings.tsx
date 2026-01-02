import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TabGroup } from '../components/TabGroup';
import { useTheme } from '../contexts/ThemeContext';
import { Check, Palette } from 'lucide-react';
export function Settings() {
  const [activeTab, setActiveTab] = useState('Appearance');
  const {
    currentTheme,
    setTheme,
    availableThemes
  } = useTheme();
  const [selectedTheme, setSelectedTheme] = useState(currentTheme.id);
  const darkThemes = availableThemes.filter(t => t.type === 'dark');
  const lightThemes = availableThemes.filter(t => t.type === 'light');
  const handleApplyTheme = () => {
    setTheme(selectedTheme);
  };
  return <div className="p-8 max-w-[1000px] mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-slate-100 tracking-tight mb-2">
          Settings
        </h1>
        <p className="text-slate-500">
          Manage system preferences and configuration.
        </p>
      </div>

      <TabGroup tabs={['General', 'Appearance', 'Notifications', 'Integrations', 'Security']} activeTab={activeTab} onChange={setActiveTab} />

      {/* General Tab */}
      {activeTab === 'General' && <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
          <h3 className="text-xl font-medium text-slate-200 mb-6">
            Company Profile
          </h3>

          <div className="space-y-6 max-w-lg">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Company Name
              </label>
              <input type="text" defaultValue="PropStack Inc." className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Support Email
              </label>
              <input type="email" defaultValue="support@propstack.com" className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Phone Number
              </label>
              <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Timezone
              </label>
              <select className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors">
                <option>Pacific Time (PT)</option>
                <option>Mountain Time (MT)</option>
                <option>Central Time (CT)</option>
                <option>Eastern Time (ET)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Currency
              </label>
              <select className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors">
                <option>USD ($)</option>
                <option>EUR (€)</option>
                <option>GBP (£)</option>
                <option>CAD ($)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Date Format
              </label>
              <select className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors">
                <option>MM/DD/YYYY</option>
                <option>DD/MM/YYYY</option>
                <option>YYYY-MM-DD</option>
              </select>
            </div>

            <div className="pt-4">
              <button className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
                Save Changes
              </button>
            </div>
          </div>
        </div>}

      {/* Appearance Tab */}
      {activeTab === 'Appearance' && <div className="space-y-8">
          {/* Dark Themes */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Palette className="text-blue-400" size={24} />
              <h3 className="text-xl font-medium text-slate-200">
                Dark Themes
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {darkThemes.map(theme => <motion.div key={theme.id} onClick={() => setSelectedTheme(theme.id)} className={`relative bg-slate-950 border-2 rounded-xl p-6 cursor-pointer transition-all ${selectedTheme === theme.id ? 'border-blue-500 shadow-lg shadow-blue-500/20' : 'border-slate-800 hover:border-slate-700'}`} whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }}>
                  {selectedTheme === theme.id && <div className="absolute top-4 right-4 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <Check size={14} className="text-white" />
                    </div>}

                  <div className="mb-4">
                    <h4 className="text-lg font-medium text-slate-200 mb-2">
                      {theme.name}
                    </h4>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                      Dark Theme
                    </p>
                  </div>

                  <div className="flex gap-2 mb-4">
                    <div className="w-12 h-12 rounded-lg border border-slate-700" style={{
                backgroundColor: theme.colors.bgPrimary
              }} title="Background" />
                    <div className="w-12 h-12 rounded-lg border border-slate-700" style={{
                backgroundColor: theme.colors.bgSecondary
              }} title="Secondary" />
                    <div className="w-12 h-12 rounded-lg border border-slate-700" style={{
                backgroundColor: theme.colors.accent
              }} title="Accent" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">Background</span>
                      <span className="text-slate-400 font-mono">
                        {theme.colors.bgPrimary}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">Accent</span>
                      <span className="text-slate-400 font-mono">
                        {theme.colors.accent}
                      </span>
                    </div>
                  </div>
                </motion.div>)}
            </div>
          </div>

          {/* Light Themes */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Palette className="text-amber-400" size={24} />
              <h3 className="text-xl font-medium text-slate-200">
                Light Themes
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {lightThemes.map(theme => <motion.div key={theme.id} onClick={() => setSelectedTheme(theme.id)} className={`relative bg-slate-950 border-2 rounded-xl p-6 cursor-pointer transition-all ${selectedTheme === theme.id ? 'border-blue-500 shadow-lg shadow-blue-500/20' : 'border-slate-800 hover:border-slate-700'}`} whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }}>
                  {selectedTheme === theme.id && <div className="absolute top-4 right-4 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <Check size={14} className="text-white" />
                    </div>}

                  <div className="mb-4">
                    <h4 className="text-lg font-medium text-slate-200 mb-2">
                      {theme.name}
                    </h4>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                      Light Theme
                    </p>
                  </div>

                  <div className="flex gap-2 mb-4">
                    <div className="w-12 h-12 rounded-lg border border-slate-700" style={{
                backgroundColor: theme.colors.bgPrimary
              }} title="Background" />
                    <div className="w-12 h-12 rounded-lg border border-slate-700" style={{
                backgroundColor: theme.colors.bgSecondary
              }} title="Secondary" />
                    <div className="w-12 h-12 rounded-lg border border-slate-700" style={{
                backgroundColor: theme.colors.accent
              }} title="Accent" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">Background</span>
                      <span className="text-slate-400 font-mono">
                        {theme.colors.bgPrimary}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">Accent</span>
                      <span className="text-slate-400 font-mono">
                        {theme.colors.accent}
                      </span>
                    </div>
                  </div>
                </motion.div>)}
            </div>
          </div>

          {/* Apply Button */}
          <div className="flex justify-end">
            <button onClick={handleApplyTheme} disabled={selectedTheme === currentTheme.id} className={`px-8 py-3 rounded-lg font-medium transition-all ${selectedTheme === currentTheme.id ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20'}`}>
              {selectedTheme === currentTheme.id ? 'Current Theme' : 'Apply Theme'}
            </button>
          </div>
        </div>}

      {/* Notifications Tab */}
      {activeTab === 'Notifications' && <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
          <h3 className="text-xl font-medium text-slate-200 mb-6">
            Notification Preferences
          </h3>

          <div className="space-y-6">
            <div className="flex items-center justify-between py-4 border-b border-slate-800">
              <div>
                <h4 className="font-medium text-slate-200 mb-1">
                  Email Notifications
                </h4>
                <p className="text-sm text-slate-500">
                  Receive updates via email
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between py-4 border-b border-slate-800">
              <div>
                <h4 className="font-medium text-slate-200 mb-1">
                  Maintenance Alerts
                </h4>
                <p className="text-sm text-slate-500">
                  Get notified about new work orders
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between py-4 border-b border-slate-800">
              <div>
                <h4 className="font-medium text-slate-200 mb-1">
                  Lease Expirations
                </h4>
                <p className="text-sm text-slate-500">
                  Reminders for upcoming lease ends
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between py-4">
              <div>
                <h4 className="font-medium text-slate-200 mb-1">
                  Payment Reminders
                </h4>
                <p className="text-sm text-slate-500">
                  Notify about overdue payments
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </div>}

      {/* Integrations Tab */}
      {activeTab === 'Integrations' && <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
          <h3 className="text-xl font-medium text-slate-200 mb-6">
            Connected Services
          </h3>

          <div className="space-y-4">
            {['QuickBooks', 'Stripe', 'Mailchimp', 'Zapier'].map(service => <div key={service} className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 font-bold">
                    {service.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-200">{service}</h4>
                    <p className="text-sm text-slate-500">Not connected</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm font-medium transition-colors">
                  Connect
                </button>
              </div>)}
          </div>
        </div>}

      {/* Security Tab */}
      {activeTab === 'Security' && <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
          <h3 className="text-xl font-medium text-slate-200 mb-6">
            Security Settings
          </h3>

          <div className="space-y-6 max-w-lg">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Current Password
              </label>
              <input type="password" placeholder="••••••••" className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                New Password
              </label>
              <input type="password" placeholder="••••••••" className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Confirm New Password
              </label>
              <input type="password" placeholder="••••••••" className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors" />
            </div>

            <div className="pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-medium text-slate-200 mb-1">
                    Two-Factor Authentication
                  </h4>
                  <p className="text-sm text-slate-500">
                    Add an extra layer of security
                  </p>
                </div>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors">
                  Enable
                </button>
              </div>
            </div>

            <div className="pt-4">
              <button className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
                Update Password
              </button>
            </div>
          </div>
        </div>}
    </div>;
}