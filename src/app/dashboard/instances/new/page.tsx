'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Loader,
  Play,
  MessageSquare,
  Send,
  Plus,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const REGIONS = [
  { value: 'us-east-1', label: 'US East (N. Virginia)' },
  { value: 'us-west-2', label: 'US West (Oregon)' },
  { value: 'eu-west-1', label: 'EU West (Ireland)' },
  { value: 'ap-southeast-1', label: 'Asia Pacific (Singapore)' },
];

const AI_MODELS = [
  { value: 'openclaw-v1', label: 'OpenClaw v1 (Recommended)' },
  { value: 'openclaw-lite', label: 'OpenClaw Lite (Faster)' },
  { value: 'openclaw-pro', label: 'OpenClaw Pro (Advanced)' },
];

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$29',
    cpu: '1 vCPU',
    memory: '2GB RAM',
    bandwidth: '100GB/month',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$99',
    cpu: '4 vCPU',
    memory: '8GB RAM',
    bandwidth: 'Unlimited',
  },
  {
    id: 'business',
    name: 'Business',
    price: '$299',
    cpu: '8 vCPU',
    memory: '32GB RAM',
    bandwidth: 'Unlimited',
  },
];

const CHANNELS = [
  { id: 'slack', label: 'Slack' },
  { id: 'teams', label: 'Microsoft Teams' },
  { id: 'discord', label: 'Discord' },
  { id: 'webhook', label: 'Webhooks' },
];

const DEPLOY_STEPS = [
  'Validating configuration',
  'Preparing resources',
  'Provisioning container',
  'Setting up networking',
  'Installing dependencies',
  'Initializing agent',
  'Running health checks',
  'Agent ready',
];

export default function NewInstancePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [deploying, setDeploying] = useState(false);
  const [deployStep, setDeployStep] = useState(0);

  // Form state
  const [name, setName] = useState('');
  const [region, setRegion] = useState('us-east-1');
  const [model, setModel] = useState('openclaw-v1');
  const [plan, setPlan] = useState('pro');
  const [channels, setChannels] = useState<string[]>([]);

  const subdomain = name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');

  const handleAddChannel = (channelId: string) => {
    setChannels((prev) =>
      prev.includes(channelId)
        ? prev.filter((c) => c !== channelId)
        : [...prev, channelId]
    );
  };

  const handleDeploy = async () => {
    setDeploying(true);
    // Simulate deployment steps
    for (let i = 0; i < DEPLOY_STEPS.length; i++) {
      setDeployStep(i);
      await new Promise((resolve) => setTimeout(resolve, 600));
    }
    // Redirect after deployment
    setTimeout(() => {
      router.push('/dashboard/instances');
    }, 1000);
  };

  if (deploying) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-full max-w-2xl px-6">
          {/* Deployment Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-white mb-2">
              Deploying your instance
            </h1>
            <p className="text-gray-400">{name}</p>
          </div>

          {/* Deployment Steps */}
          <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8 mb-8">
            <div className="space-y-4">
              {DEPLOY_STEPS.map((stepText, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 transition-all"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                    {idx < deployStep ? (
                      <CheckCircle2 size={24} className="text-green-500" />
                    ) : idx === deployStep ? (
                      <Loader
                        size={24}
                        className="text-blue-500 animate-spin"
                      />
                    ) : (
                      <div className="w-3 h-3 rounded-full bg-[#1f1f2e]" />
                    )}
                  </div>
                  <span
                    className={cn(
                      'text-sm font-medium transition-all',
                      idx <= deployStep ? 'text-white' : 'text-gray-600'
                    )}
                  >
                    {stepText}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-[#1f1f2e] rounded-full overflow-hidden mb-6">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
              style={{
                width: `${((deployStep + 1) / DEPLOY_STEPS.length) * 100}%`,
              }}
            />
          </div>

          <p className="text-center text-gray-500 text-sm">
            {((deployStep + 1) / DEPLOY_STEPS.length) * 100).toFixed(0)}% Complete
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen py-12">
      <div className="w-full max-w-2xl px-6">
        {/* Progress Indicator */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={cn(
                  'flex-1 h-2 rounded-full transition-all',
                  s <= step
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500'
                    : 'bg-[#1f1f2e]',
                  s < 3 && 'mr-4'
                )}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">Step {step} of 3</span>
            <span className="text-gray-500">
              {step === 1 && 'Name your agent'}
              {step === 2 && 'Configure deployment'}
              {step === 3 && 'Review & deploy'}
            </span>
          </div>
        </div>

        {/* Step 1: Name */}
        {step === 1 && (
          <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              Name your agent
            </h2>
            <p className="text-gray-400 mb-8">
              Choose a memorable name for your OpenClaw instance
            </p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Instance Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Customer Support Bot"
                  className="w-full px-4 py-3 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f] text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Subdomain Preview
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">https://</span>
                  <input
                    type="text"
                    value={subdomain || 'your-instance'}
                    disabled
                    className="flex-1 px-4 py-3 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f] text-white disabled:text-gray-500"
                  />
                  <span className="text-gray-400">.startclaw.com</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Auto-generated from your instance name
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Configure */}
        {step === 2 && (
          <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              Configure your deployment
            </h2>
            <p className="text-gray-400 mb-8">
              Set up region, model, and messaging channels
            </p>

            <div className="space-y-6">
              {/* Region */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Region
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f] text-white focus:outline-none focus:border-blue-500/50 transition-all"
                >
                  {REGIONS.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* AI Model */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  AI Model
                </label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-[#1f1f2e] bg-[#0a0a0f] text-white focus:outline-none focus:border-blue-500/50 transition-all"
                >
                  {AI_MODELS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Plan */}
              <div>
                <label className="block text-sm font-medium text-white mb-3">
                  Select Plan
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {PLANS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPlan(p.id)}
                      className={cn(
                        'p-4 rounded-lg border transition-all text-left',
                        plan === p.id
                          ? 'border-blue-500/50 bg-blue-500/10'
                          : 'border-[#1f1f2e] bg-[#0a0a0f] hover:border-blue-500/30'
                      )}
                    >
                      <p className="font-semibold text-white">{p.name}</p>
                      <p className="text-sm text-blue-400 mb-3">{p.price}</p>
                      <div className="space-y-1 text-xs text-gray-500">
                        <p>{p.cpu}</p>
                        <p>{p.memory}</p>
                        <p>{p.bandwidth}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Messaging Channels */}
              <div>
                <label className="block text-sm font-medium text-white mb-3">
                  Messaging Channels
                </label>
                <div className="space-y-2">
                  {CHANNELS.map((channel) => (
                    <button
                      key={channel.id}
                      onClick={() => handleAddChannel(channel.id)}
                      className={cn(
                        'w-full p-3 rounded-lg border transition-all text-left flex items-center gap-3',
                        channels.includes(channel.id)
                          ? 'border-blue-500/50 bg-blue-500/10'
                          : 'border-[#1f1f2e] bg-[#0a0a0f] hover:border-blue-500/30'
                      )}
                    >
                      <div
                        className={cn(
                          'w-5 h-5 rounded border flex items-center justify-center flex-shrink-0',
                          channels.includes(channel.id)
                            ? 'bg-blue-500 border-blue-500'
                            : 'border-[#1f1f2e]'
                        )}
                      >
                        {channels.includes(channel.id) && (
                          <CheckCircle2 size={16} className="text-white" />
                        )}
                      </div>
                      <span className="text-white">{channel.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              Review & Deploy
            </h2>
            <p className="text-gray-400 mb-8">
              Verify your configuration before deployment
            </p>

            <div className="space-y-4 mb-8">
              {/* Summary Card */}
              <div className="bg-[#0a0a0f] rounded-lg p-6 border border-[#1f1f2e]">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Instance Name</p>
                    <p className="text-white font-semibold">{name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Subdomain</p>
                    <p className="text-white font-semibold">
                      {subdomain}.startclaw.com
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Region</p>
                    <p className="text-white font-semibold">
                      {REGIONS.find((r) => r.value === region)?.label}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Model</p>
                    <p className="text-white font-semibold">
                      {AI_MODELS.find((m) => m.value === model)?.label}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Plan</p>
                    <p className="text-white font-semibold">
                      {PLANS.find((p) => p.id === plan)?.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Channels</p>
                    <p className="text-white font-semibold">
                      {channels.length > 0
                        ? `${channels.length} enabled`
                        : 'None'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Channels List */}
              {channels.length > 0 && (
                <div className="bg-[#0a0a0f] rounded-lg p-6 border border-[#1f1f2e]">
                  <p className="text-sm font-semibold text-white mb-3">
                    Enabled Channels
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {channels.map((ch) => (
                      <span
                        key={ch}
                        className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-medium"
                      >
                        {CHANNELS.find((c) => c.id === ch)?.label}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Warning */}
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-8">
              <p className="text-sm text-yellow-300">
                Once deployed, your instance will be live and accessible at your
                subdomain. You can modify settings anytime.
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-8">
          <button
            onClick={() => setStep(step - 1)}
            disabled={step === 1}
            className="flex items-center gap-2 px-6 py-3 rounded-lg border border-[#1f1f2e] text-white hover:bg-[#1f1f2e] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft size={18} />
            Back
          </button>

          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={step === 1 && !name}
              className="ml-auto flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Next
              <ChevronRight size={18} />
            </button>
          ) : (
            <button
              onClick={handleDeploy}
              className="ml-auto flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium hover:shadow-lg hover:shadow-green-500/30 transition-all"
            >
              <Play size={18} />
              Deploy Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
