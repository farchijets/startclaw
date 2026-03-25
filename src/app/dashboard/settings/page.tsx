'use client';

import { useState } from 'react';
import {
  Copy,
  Eye,
  EyeOff,
  Trash2,
  Plus,
  AlertCircle,
  Check,
  Bell,
  Lock,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const API_KEYS = [
  {
    id: '1',
    name: 'Production Key',
    key: 'sk_live_abc123def456ghi789',
    created: 'Jan 15, 2026',
    lastUsed: '10 minutes ago',
  },
  {
    id: '2',
    name: 'Development Key',
    key: 'sk_test_xyz789uvw456rst123',
    created: 'Dec 1, 2025',
    lastUsed: '2 hours ago',
  },
  {
    id: '3',
    name: 'Testing Key',
    key: 'sk_test_abc111def222ghi333',
    created: 'Nov 20, 2025',
    lastUsed: '3 days ago',
  },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [visibleKeys, setVisibleKeys] = useState<string[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [showNewKeyModal, setShowNewKeyModal] = useState(false);

  // Form state
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john@example.com');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    deploymentNotifications: true,
    billingAlerts: true,
    weeklyReport: false,
  });

  const toggleKeyVisibility = (keyId: string) => {
    setVisibleKeys((prev) =>
      prev.includes(keyId)
        ? prev.filter((k) => k !== keyId)
        : [...prev, keyId]
    );
  };

  const copyToClipboard = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const maskedKey = (key: string) => {
    return key.slice(0, 10) + '...' + key.slice(-4);
  };

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#1f1f2e] overflow-x-auto">
        {[
          { id: 'profile', label: 'Profile', icon: User },
          { id: 'security', label: 'Security', icon: Lock },
          { id: 'api-keys', label: 'API Keys', icon: Plus },
          { id: 'notifications', label: 'Notifications', icon: Bell },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-4 text-sm font-medium transition-all border-b-2',
                activeTab === tab.id
                  ? 'border-blue-500 text-white'
                  : 'border-transparent text-gray-400 hover:text-white'
              )}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Profile Settings</h2>

          <div className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f] text-white focus:outline-none focus:border-blue-500/50 transition-all"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f] text-white focus:outline-none focus:border-blue-500/50 transition-all"
              />
              <p className="text-xs text-gray-500 mt-1">
                Used for login and account recovery
              </p>
            </div>

            {/* Avatar */}
            <div>
              <label className="block text-sm font-medium text-white mb-4">
                Avatar
              </label>
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                  {name[0]}
                </div>
                <button className="px-4 py-2 rounded-lg border border-[#1f1f2e] text-white hover:bg-[#1f1f2e] transition-all text-sm font-medium">
                  Upload Photo
                </button>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end pt-6 border-t border-[#1f1f2e]">
              <button className="flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                <Check size={18} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Security Settings</h2>

          <div className="space-y-6">
            {/* Change Password */}
            <div className="pb-6 border-b border-[#1f1f2e]">
              <h3 className="text-lg font-semibold text-white mb-4">
                Change Password
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f] text-white focus:outline-none focus:border-blue-500/50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f] text-white focus:outline-none focus:border-blue-500/50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f] text-white focus:outline-none focus:border-blue-500/50 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Two-Factor Authentication */}
            <div className="pb-6 border-b border-[#1f1f2e]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Two-Factor Authentication
                  </h3>
                  <p className="text-sm text-gray-400">
                    Add an extra layer of security
                  </p>
                </div>
                <button className="px-4 py-2 rounded-lg border border-[#1f1f2e] text-white hover:bg-[#1f1f2e] transition-all text-sm font-medium">
                  Enable 2FA
                </button>
              </div>
            </div>

            {/* Active Sessions */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">
                Active Sessions
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f]">
                  <div>
                    <p className="text-white font-medium">Current Session</p>
                    <p className="text-sm text-gray-500">
                      Chrome on macOS · Last active 5 minutes ago
                    </p>
                  </div>
                  <span className="text-xs text-green-400 font-semibold">
                    ACTIVE
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f]">
                  <div>
                    <p className="text-white font-medium">Safari on iPhone</p>
                    <p className="text-sm text-gray-500">
                      Last active 2 days ago
                    </p>
                  </div>
                  <button className="text-xs text-gray-400 hover:text-red-400 transition-all">
                    Sign out
                  </button>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end pt-6 border-t border-[#1f1f2e]">
              <button className="flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                <Check size={18} />
                Update Security
              </button>
            </div>
          </div>
        </div>
      )}

      {/* API Keys Tab */}
      {activeTab === 'api-keys' && (
        <div className="space-y-6">
          {/* API Keys Section */}
          <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">API Keys</h2>
              <button
                onClick={() => setShowNewKeyModal(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all text-sm"
              >
                <Plus size={16} />
                Generate New Key
              </button>
            </div>

            <p className="text-gray-400 mb-6">
              Your API keys are sensitive. Keep them secure and do not share them
              publicly.
            </p>

            <div className="space-y-4">
              {API_KEYS.map((apiKey) => (
                <div
                  key={apiKey.id}
                  className="p-4 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f] hover:border-blue-500/30 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-white font-semibold">{apiKey.name}</p>
                      <p className="text-xs text-gray-500">
                        Created {apiKey.created}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setDeleteTarget(apiKey.id);
                        setShowDeleteConfirm(true);
                      }}
                      className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mb-3 p-3 bg-[#111118] rounded border border-[#1f1f2e]">
                    <code className="text-sm text-gray-400 flex-1 font-mono">
                      {visibleKeys.includes(apiKey.id)
                        ? apiKey.key
                        : maskedKey(apiKey.key)}
                    </code>
                    <button
                      onClick={() => toggleKeyVisibility(apiKey.id)}
                      className="p-2 text-gray-400 hover:text-white transition-all"
                    >
                      {visibleKeys.includes(apiKey.id) ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>
                    <button
                      onClick={() => copyToClipboard(apiKey.key)}
                      className="p-2 text-gray-400 hover:text-blue-400 transition-all"
                    >
                      {copiedKey === apiKey.key ? (
                        <Check size={16} className="text-green-400" />
                      ) : (
                        <Copy size={16} />
                      )}
                    </button>
                  </div>

                  <p className="text-xs text-gray-500">
                    Last used: {apiKey.lastUsed}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Documentation Link */}
          <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 p-8">
            <h3 className="text-lg font-bold text-purple-300 mb-2">
              API Documentation
            </h3>
            <p className="text-gray-300 mb-4">
              Learn how to use our API to programmatically manage your instances
              and deployments.
            </p>
            <button className="px-4 py-2 rounded-lg border border-purple-500/30 text-purple-300 hover:bg-purple-500/10 transition-all font-medium text-sm">
              View Docs
            </button>
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8">
          <h2 className="text-2xl font-bold text-white mb-6">
            Notification Preferences
          </h2>

          <div className="space-y-4 mb-8">
            {[
              {
                key: 'emailAlerts',
                title: 'Email Alerts',
                description: 'Get notified of important account events',
              },
              {
                key: 'deploymentNotifications',
                title: 'Deployment Notifications',
                description: 'Receive updates when instances are deployed',
              },
              {
                key: 'billingAlerts',
                title: 'Billing Alerts',
                description: 'Get notified about billing and subscription changes',
              },
              {
                key: 'weeklyReport',
                title: 'Weekly Report',
                description: 'Receive a summary of your usage and activity',
              },
            ].map((setting) => (
              <label
                key={setting.key}
                className="flex items-center justify-between p-4 rounded-lg border border-[#1f1f2e] hover:bg-[#1f1f2e]/50 cursor-pointer transition-all"
              >
                <div>
                  <p className="text-white font-medium">{setting.title}</p>
                  <p className="text-sm text-gray-500">{setting.description}</p>
                </div>
                <button
                  className={cn(
                    'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                    notifications[setting.key as keyof typeof notifications]
                      ? 'bg-blue-500/30'
                      : 'bg-gray-500/20'
                  )}
                  onClick={() =>
                    setNotifications((prev) => ({
                      ...prev,
                      [setting.key]: !prev[setting.key as keyof typeof notifications],
                    }))
                  }
                >
                  <span
                    className={cn(
                      'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                      notifications[setting.key as keyof typeof notifications]
                        ? 'translate-x-6'
                        : 'translate-x-1'
                    )}
                  />
                </button>
              </label>
            ))}
          </div>

          {/* Danger Zone */}
          <div className="border-t border-[#1f1f2e] pt-8">
            <h3 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
              <AlertCircle size={20} />
              Danger Zone
            </h3>
            <p className="text-gray-400 mb-4">
              Permanently delete your account and all associated data
            </p>
            <button className="px-6 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all font-medium">
              Delete Account
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold text-white mb-2">Delete API Key?</h3>
            <p className="text-gray-400 mb-6">
              This action cannot be undone. Applications using this key will stop
              working immediately.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setDeleteTarget(null);
                }}
                className="flex-1 px-4 py-2 rounded-lg border border-[#1f1f2e] text-white hover:bg-[#1f1f2e] transition-all"
              >
                Cancel
              </button>
              <button className="flex-1 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-all font-medium">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Key Modal */}
      {showNewKeyModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold text-white mb-4">Generate New API Key</h3>
            <div className="mb-6">
              <label className="block text-sm font-medium text-white mb-2">
                Key Name
              </label>
              <input
                type="text"
                placeholder="e.g., Staging Environment"
                className="w-full px-4 py-2 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f] text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 transition-all"
              />
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setShowNewKeyModal(false)}
                className="flex-1 px-4 py-2 rounded-lg border border-[#1f1f2e] text-white hover:bg-[#1f1f2e] transition-all"
              >
                Cancel
              </button>
              <button className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                Generate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
