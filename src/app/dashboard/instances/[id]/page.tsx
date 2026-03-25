'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ExternalLink,
  Copy,
  Settings as SettingsIcon,
  FileText,
  Zap,
  MoreVertical,
  AlertCircle,
  Trash2,
  Square,
  Play,
  Cpu,
  HardDrive,
  Network,
  Edit2,
  Check,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Instance {
  id: string;
  name: string;
  subdomain: string;
  status: 'running' | 'stopped';
  uptime: number;
  region: string;
  plan: string;
  model: string;
  cpu: number;
  memory: number;
  storage: number;
}

const mockInstance: Instance = {
  id: '1',
  name: 'Support Bot',
  subdomain: 'support-bot',
  status: 'running',
  uptime: 99.8,
  region: 'us-east-1',
  plan: 'Pro',
  model: 'openclaw-v1',
  cpu: 45,
  memory: 62,
  storage: 34,
};

const MOCK_LOGS = [
  { level: 'info', message: 'Agent initialized successfully', time: '10:45:23' },
  { level: 'info', message: 'Connected to message broker', time: '10:45:24' },
  { level: 'info', message: 'Skills loaded: 12 total', time: '10:45:25' },
  { level: 'info', message: 'Slack integration connected', time: '10:45:26' },
  { level: 'info', message: 'Started handling requests', time: '10:45:27' },
  { level: 'success', message: 'System ready', time: '10:45:28' },
  { level: 'info', message: 'New request: question answering', time: '10:50:12' },
  { level: 'info', message: 'Request processed in 234ms', time: '10:50:13' },
  { level: 'info', message: 'Response sent to user', time: '10:50:14' },
];

const SKILLS = [
  { id: '1', name: 'Question Answering', enabled: true, category: 'Core' },
  { id: '2', name: 'Ticket Creation', enabled: true, category: 'Integration' },
  { id: '3', name: 'Knowledge Base Search', enabled: true, category: 'Core' },
  { id: '4', name: 'Sentiment Analysis', enabled: false, category: 'Analytics' },
  { id: '5', name: 'Email Integration', enabled: true, category: 'Integration' },
  { id: '6', name: 'Language Translation', enabled: false, category: 'Advanced' },
];

export default function InstanceDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [newName, setNewName] = useState(mockInstance.name);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(
      `https://${mockInstance.subdomain}.startclaw.com`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveName = () => {
    setEditingName(false);
    // Save to API would happen here
  };

  const getLogColor = (level: string) => {
    switch (level) {
      case 'info':
        return 'text-blue-400';
      case 'success':
        return 'text-green-400';
      case 'warning':
        return 'text-yellow-400';
      case 'error':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Instance Header */}
      <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            {editingName ? (
              <div className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="px-4 py-2 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f] text-white focus:outline-none focus:border-blue-500/50"
                />
                <button
                  onClick={handleSaveName}
                  className="p-2 text-green-400 hover:bg-green-500/10 rounded-lg transition-all"
                >
                  <Check size={18} />
                </button>
                <button
                  onClick={() => {
                    setEditingName(false);
                    setNewName(mockInstance.name);
                  }}
                  className="p-2 text-gray-400 hover:bg-gray-500/10 rounded-lg transition-all"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-white">
                  {mockInstance.name}
                </h1>
                <button
                  onClick={() => setEditingName(true)}
                  className="p-2 text-gray-400 hover:bg-[#1f1f2e] rounded-lg transition-all"
                >
                  <Edit2 size={18} />
                </button>
              </div>
            )}

            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-green-500/20 text-green-400 border border-green-500/30">
                <Play size={14} />
                Running
              </span>
              <span className="text-gray-400">Uptime: {mockInstance.uptime}%</span>
            </div>
          </div>

          <button className="p-2 text-gray-400 hover:bg-[#1f1f2e] rounded-lg transition-all">
            <MoreVertical size={20} />
          </button>
        </div>

        {/* Instance URL */}
        <div className="flex items-center gap-3 p-4 rounded-lg bg-[#0a0a0f] border border-[#1f1f2e]">
          <span className="text-gray-500 text-sm">
            https://{mockInstance.subdomain}.startclaw.com
          </span>
          <div className="flex gap-2">
            <button
              onClick={handleCopyUrl}
              className="p-2 text-gray-400 hover:text-white hover:bg-[#1f1f2e] rounded transition-all"
            >
              <Copy size={16} />
            </button>
            <button
              onClick={() =>
                window.open(
                  `https://${mockInstance.subdomain}.startclaw.com`,
                  '_blank'
                )
              }
              className="p-2 text-gray-400 hover:text-white hover:bg-[#1f1f2e] rounded transition-all"
            >
              <ExternalLink size={16} />
            </button>
          </div>
          {copied && (
            <span className="text-xs text-green-400 ml-auto">Copied!</span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#1f1f2e] overflow-x-auto">
        {[
          { id: 'overview', label: 'Overview', icon: SettingsIcon },
          { id: 'logs', label: 'Logs', icon: FileText },
          { id: 'skills', label: 'Skills', icon: Zap },
          { id: 'settings', label: 'Settings', icon: SettingsIcon },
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

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Resource Usage */}
          <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-6">
            <h3 className="text-lg font-bold text-white mb-6">Resource Usage</h3>
            <div className="space-y-6">
              {/* CPU */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Cpu size={16} className="text-blue-400" />
                    <span className="text-sm font-medium text-white">CPU</span>
                  </div>
                  <span className="text-sm font-semibold text-white">
                    {mockInstance.cpu}%
                  </span>
                </div>
                <div className="w-full h-3 bg-[#1f1f2e] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                    style={{ width: `${mockInstance.cpu}%` }}
                  />
                </div>
              </div>

              {/* Memory */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <HardDrive size={16} className="text-purple-400" />
                    <span className="text-sm font-medium text-white">
                      Memory
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-white">
                    {mockInstance.memory}%
                  </span>
                </div>
                <div className="w-full h-3 bg-[#1f1f2e] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                    style={{ width: `${mockInstance.memory}%` }}
                  />
                </div>
              </div>

              {/* Storage */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <HardDrive size={16} className="text-green-400" />
                    <span className="text-sm font-medium text-white">
                      Storage
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-white">
                    {mockInstance.storage}%
                  </span>
                </div>
                <div className="w-full h-3 bg-[#1f1f2e] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                    style={{ width: `${mockInstance.storage}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Connection Info */}
          <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-6">
            <h3 className="text-lg font-bold text-white mb-6">Connection Info</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Region</p>
                <p className="text-white font-semibold">{mockInstance.region}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Plan</p>
                <p className="text-white font-semibold">{mockInstance.plan}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">AI Model</p>
                <p className="text-white font-semibold">{mockInstance.model}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Status</p>
                <p className="text-white font-semibold">
                  {mockInstance.status.charAt(0).toUpperCase() +
                    mockInstance.status.slice(1)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Logs Tab */}
      {activeTab === 'logs' && (
        <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-6">
          <div className="font-mono text-sm bg-[#0a0a0f] rounded-lg p-4 max-h-96 overflow-y-auto border border-[#1f1f2e]">
            {MOCK_LOGS.map((log, idx) => (
              <div
                key={idx}
                className={cn(
                  'flex items-center gap-3 py-1',
                  getLogColor(log.level)
                )}
              >
                <span className="text-gray-600 w-24">[{log.time}]</span>
                <span className="text-purple-400 uppercase text-xs font-semibold w-12">
                  {log.level}
                </span>
                <span>{log.message}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills Tab */}
      {activeTab === 'skills' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILLS.map((skill) => (
            <div
              key={skill.id}
              className="rounded-lg border border-[#1f1f2e] bg-[#111118] p-4 flex items-center justify-between"
            >
              <div>
                <p className="font-semibold text-white">{skill.name}</p>
                <p className="text-xs text-gray-500">{skill.category}</p>
              </div>
              <button
                className={cn(
                  'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                  skill.enabled
                    ? 'bg-green-500/30'
                    : 'bg-gray-500/20'
                )}
              >
                <span
                  className={cn(
                    'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                    skill.enabled ? 'translate-x-6' : 'translate-x-1'
                  )}
                />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          {/* General Settings */}
          <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-6">
            <h3 className="text-lg font-bold text-white mb-4">General Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  AI Model
                </label>
                <select className="w-full px-4 py-2 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f] text-white focus:outline-none focus:border-blue-500/50">
                  <option>OpenClaw v1</option>
                  <option>OpenClaw Lite</option>
                  <option>OpenClaw Pro</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Messaging Channels
                </label>
                <div className="space-y-2">
                  {['Slack', 'Teams', 'Discord', 'Webhooks'].map((channel) => (
                    <label
                      key={channel}
                      className="flex items-center gap-3 p-3 rounded-lg border border-[#1f1f2e] hover:bg-[#1f1f2e] cursor-pointer transition-all"
                    >
                      <input
                        type="checkbox"
                        defaultChecked={
                          ['Slack', 'Webhooks'].includes(channel)
                        }
                        className="w-4 h-4"
                      />
                      <span className="text-white text-sm">{channel}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6">
            <h3 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
              <AlertCircle size={20} />
              Danger Zone
            </h3>
            <div className="space-y-4">
              <button className="w-full px-4 py-2 rounded-lg border border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10 transition-all text-sm font-medium flex items-center gap-2">
                <Square size={16} />
                Stop Instance
              </button>
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full px-4 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all text-sm font-medium flex items-center gap-2"
              >
                <Trash2 size={16} />
                Delete Instance
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold text-white mb-2">Delete Instance?</h3>
            <p className="text-gray-400 mb-6">
              This will permanently delete "{mockInstance.name}" and all associated
              data. This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowDeleteConfirm(false)}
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
    </div>
  );
}
