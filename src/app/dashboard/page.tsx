'use client';

import { useSession } from 'next-auth/react';
import {
  Zap,
  Clock,
  Activity,
  Zap as ZapIcon,
  Play,
  Square,
  AlertCircle,
  BookOpen,
  CreditCard,
  Plus,
  TrendingUp,
  Cpu,
  HardDrive,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const STATS = [
  {
    label: 'Active Instances',
    value: '3',
    change: '+1 this week',
    icon: Zap,
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    label: 'Total Uptime',
    value: '99.8%',
    change: '+0.2% this month',
    icon: Clock,
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    label: 'API Calls',
    value: '2.4M',
    change: 'this month',
    icon: Activity,
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    label: 'Current Plan',
    value: 'Pro',
    change: '$99/month',
    icon: CreditCard,
    gradient: 'from-orange-500 to-red-500',
  },
];

const INSTANCES = [
  {
    id: '1',
    name: 'Support Bot',
    status: 'running',
    region: 'us-east-1',
    plan: 'Pro',
    cpu: 45,
    memory: 62,
  },
  {
    id: '2',
    name: 'Sales Agent',
    status: 'running',
    region: 'us-west-2',
    plan: 'Business',
    cpu: 78,
    memory: 85,
  },
  {
    id: '3',
    name: 'Analytics Bot',
    status: 'stopped',
    region: 'eu-west-1',
    plan: 'Starter',
    cpu: 0,
    memory: 0,
  },
];

const ACTIVITY = [
  {
    id: '1',
    action: 'Deployed new instance',
    target: 'Customer Success Bot',
    timestamp: '2 hours ago',
    icon: Plus,
  },
  {
    id: '2',
    action: 'Updated instance configuration',
    target: 'Support Bot',
    timestamp: '5 hours ago',
    icon: Zap,
  },
  {
    id: '3',
    action: 'Scaled resources',
    target: 'Sales Agent',
    timestamp: '1 day ago',
    icon: TrendingUp,
  },
  {
    id: '4',
    action: 'Added new API key',
    target: 'Production Key #4',
    timestamp: '2 days ago',
    icon: Plus,
  },
  {
    id: '5',
    action: 'Updated billing plan',
    target: 'Changed to Pro',
    timestamp: '3 days ago',
    icon: CreditCard,
  },
];

export default function DashboardPage() {
  const { data: session } = useSession();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'bg-green-500/20 text-green-400 border border-green-500/30';
      case 'stopped':
        return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30';
      case 'error':
        return 'bg-red-500/20 text-red-400 border border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border border-gray-500/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return Play;
      case 'stopped':
        return Square;
      case 'error':
        return AlertCircle;
      default:
        return Activity;
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">
          Welcome back, {session?.user?.name?.split(' ')[0] || 'User'}!
        </h2>
        <p className="text-gray-400">
          Here's an overview of your deployment platform.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-6 hover:border-purple-500/30 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-gray-400">{stat.label}</p>
                <div
                  className={cn(
                    'p-2 rounded-lg bg-gradient-to-br text-white',
                    `from-${stat.gradient.split(' ')[1]} to-${stat.gradient.split(' ')[3]}`
                  )}
                >
                  <Icon size={18} />
                </div>
              </div>
              <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.change}</p>
            </div>
          );
        })}
      </div>

      {/* Instance Status & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Instance Status */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white">Instance Status</h3>
              <button className="text-sm text-blue-400 hover:text-blue-300 transition-all">
                View all
              </button>
            </div>

            <div className="space-y-3">
              {INSTANCES.map((instance) => {
                const StatusIcon = getStatusIcon(instance.status);
                return (
                  <div
                    key={instance.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-[#1f1f2e] hover:border-purple-500/30 bg-[#0a0a0f] transition-all"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-blue-400">
                        <Zap size={18} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-white">
                          {instance.name}
                        </p>
                        <p className="text-xs text-gray-500">{instance.region}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium',
                          getStatusColor(instance.status)
                        )}
                      >
                        <StatusIcon size={14} />
                        {instance.status.charAt(0).toUpperCase() +
                          instance.status.slice(1)}
                      </span>

                      <div className="text-right hidden sm:block">
                        <p className="text-xs text-gray-400">{instance.plan}</p>
                        <div className="flex gap-2 mt-1">
                          <span className="text-xs text-gray-500">
                            CPU: {instance.cpu}%
                          </span>
                          <span className="text-xs text-gray-500">
                            RAM: {instance.memory}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-6">
          <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all">
              <Plus size={18} />
              Deploy New Instance
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-[#1f1f2e] text-gray-300 hover:bg-[#1f1f2e] transition-all">
              <CreditCard size={18} />
              View Billing
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-[#1f1f2e] text-gray-300 hover:bg-[#1f1f2e] transition-all">
              <BookOpen size={18} />
              API Documentation
            </button>
          </div>
        </div>
      </div>

      {/* Recent Activity & Resource Usage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-6">
          <h3 className="text-lg font-bold text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {ACTIVITY.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-4 pb-3 border-b border-[#1f1f2e] last:border-0"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                    <Icon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white">
                      {item.action}{' '}
                      <span className="text-blue-400">{item.target}</span>
                    </p>
                    <p className="text-xs text-gray-500">{item.timestamp}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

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
                <span className="text-sm font-semibold text-white">62%</span>
              </div>
              <div className="w-full h-2 bg-[#1f1f2e] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                  style={{ width: '62%' }}
                />
              </div>
            </div>

            {/* Memory */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <HardDrive size={16} className="text-purple-400" />
                  <span className="text-sm font-medium text-white">Memory</span>
                </div>
                <span className="text-sm font-semibold text-white">78%</span>
              </div>
              <div className="w-full h-2 bg-[#1f1f2e] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                  style={{ width: '78%' }}
                />
              </div>
            </div>

            {/* Storage */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <HardDrive size={16} className="text-green-400" />
                  <span className="text-sm font-medium text-white">Storage</span>
                </div>
                <span className="text-sm font-semibold text-white">45%</span>
              </div>
              <div className="w-full h-2 bg-[#1f1f2e] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                  style={{ width: '45%' }}
                />
              </div>
            </div>

            {/* Bandwidth */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Activity size={16} className="text-orange-400" />
                  <span className="text-sm font-medium text-white">Bandwidth</span>
                </div>
                <span className="text-sm font-semibold text-white">28%</span>
              </div>
              <div className="w-full h-2 bg-[#1f1f2e] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                  style={{ width: '28%' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
