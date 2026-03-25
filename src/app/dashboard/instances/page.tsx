'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Plus,
  Search,
  Play,
  Square,
  Settings,
  Trash2,
  ExternalLink,
  AlertCircle,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Instance {
  id: string;
  name: string;
  subdomain: string;
  status: 'running' | 'stopped' | 'error';
  region: string;
  plan: string;
  cpu: number;
  memory: number;
  lastActive: string;
}

const INSTANCES: Instance[] = [
  {
    id: '1',
    name: 'Support Bot',
    subdomain: 'support-bot',
    status: 'running',
    region: 'us-east-1',
    plan: 'Pro',
    cpu: 45,
    memory: 62,
    lastActive: '2 minutes ago',
  },
  {
    id: '2',
    name: 'Sales Agent',
    subdomain: 'sales-agent',
    status: 'running',
    region: 'us-west-2',
    plan: 'Business',
    cpu: 78,
    memory: 85,
    lastActive: '5 seconds ago',
  },
  {
    id: '3',
    name: 'Analytics Bot',
    subdomain: 'analytics-bot',
    status: 'stopped',
    region: 'eu-west-1',
    plan: 'Starter',
    cpu: 0,
    memory: 0,
    lastActive: '3 days ago',
  },
  {
    id: '4',
    name: 'Customer Onboarding',
    subdomain: 'customer-onboard',
    status: 'running',
    region: 'ap-southeast-1',
    plan: 'Pro',
    cpu: 34,
    memory: 48,
    lastActive: '1 hour ago',
  },
  {
    id: '5',
    name: 'Internal Tools',
    subdomain: 'internal-tools',
    status: 'error',
    region: 'us-east-1',
    plan: 'Starter',
    cpu: 92,
    memory: 95,
    lastActive: '10 minutes ago',
  },
];

export default function InstancesPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredInstances = INSTANCES.filter((instance) => {
    const matchesSearch =
      instance.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      instance.subdomain.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === 'all' || instance.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
        return Zap;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-1">Your Instances</h2>
          <p className="text-gray-400">
            Manage and monitor your OpenClaw deployments
          </p>
        </div>
        <button
          onClick={() => router.push('/dashboard/instances/new')}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all"
        >
          <Plus size={18} />
          Deploy New Instance
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            placeholder="Search instances..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-[#1f1f2e] bg-[#111118] text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-all"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 rounded-lg border border-[#1f1f2e] bg-[#111118] text-white focus:outline-none focus:border-blue-500/50 transition-all"
        >
          <option value="all">All Status</option>
          <option value="running">Running</option>
          <option value="stopped">Stopped</option>
          <option value="error">Error</option>
        </select>
      </div>

      {/* Instances Grid */}
      {filteredInstances.length === 0 ? (
        <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-12 text-center">
          <Zap size={48} className="mx-auto mb-4 text-gray-600" />
          <h3 className="text-xl font-semibold text-white mb-2">
            {searchQuery || statusFilter !== 'all'
              ? 'No instances found'
              : 'No instances yet'}
          </h3>
          <p className="text-gray-400 mb-6">
            {searchQuery || statusFilter !== 'all'
              ? 'Try adjusting your filters'
              : 'Deploy your first OpenClaw agent to get started'}
          </p>
          {!searchQuery && statusFilter === 'all' && (
            <button
              onClick={() => router.push('/dashboard/instances/new')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all"
            >
              <Plus size={18} />
              Deploy New Instance
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInstances.map((instance) => {
            const StatusIcon = getStatusIcon(instance.status);
            return (
              <div
                key={instance.id}
                className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-6 hover:border-purple-500/30 transition-all group"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {instance.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {instance.subdomain}.startclaw.com
                    </p>
                  </div>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium flex-shrink-0',
                      getStatusColor(instance.status)
                    )}
                  >
                    <StatusIcon size={12} />
                    {instance.status.charAt(0).toUpperCase() +
                      instance.status.slice(1)}
                  </span>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-3 py-4 border-y border-[#1f1f2e] mb-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Region</p>
                    <p className="text-sm font-medium text-white">
                      {instance.region}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Plan</p>
                    <p className="text-sm font-medium text-white">
                      {instance.plan}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">CPU</p>
                    <p className="text-sm font-medium text-white">
                      {instance.cpu}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Memory</p>
                    <p className="text-sm font-medium text-white">
                      {instance.memory}%
                    </p>
                  </div>
                </div>

                {/* Last Active */}
                <p className="text-xs text-gray-500 mb-4">
                  Last active: {instance.lastActive}
                </p>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      window.open(
                        `https://${instance.subdomain}.startclaw.com`,
                        '_blank'
                      )
                    }
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-[#1f1f2e] text-gray-300 hover:bg-[#1f1f2e] transition-all text-sm"
                  >
                    <ExternalLink size={14} />
                    Open
                  </button>
                  <button className="p-2 rounded-lg border border-[#1f1f2e] text-gray-300 hover:bg-[#1f1f2e] transition-all"
                    onClick={() => router.push(`/dashboard/instances/${instance.id}`)}>
                    <Settings size={16} />
                  </button>
                  <button className="p-2 rounded-lg border border-[#1f1f2e] text-gray-300 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400 transition-all">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
