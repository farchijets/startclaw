'use client';

import { useState } from 'react';
import {
  CreditCard,
  Check,
  Download,
  ChevronRight,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$29',
    pricePerMonth: 29,
    description: 'Perfect for getting started',
    features: [
      '1 Active Instance',
      '1 vCPU, 2GB RAM',
      '100GB Bandwidth/month',
      'Community Support',
      'Basic Integrations',
    ],
    current: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$99',
    pricePerMonth: 99,
    description: 'Best for growing teams',
    features: [
      'Up to 5 Instances',
      '4 vCPU, 8GB RAM',
      'Unlimited Bandwidth',
      'Priority Support',
      'All Integrations',
      'Custom Domain',
      'API Access',
    ],
    current: true,
    popular: true,
  },
  {
    id: 'business',
    name: 'Business',
    price: '$299',
    pricePerMonth: 299,
    description: 'For enterprises',
    features: [
      'Unlimited Instances',
      '8 vCPU, 32GB RAM',
      'Unlimited Bandwidth',
      '24/7 Dedicated Support',
      'All Integrations',
      'Custom Domains (Unlimited)',
      'Advanced API',
      'SLA Guarantee',
    ],
    current: false,
  },
];

const INVOICES = [
  {
    id: '1',
    date: 'Mar 1, 2026',
    period: 'Mar 1 - Mar 31, 2026',
    amount: '$99.00',
    status: 'Paid',
    url: '#',
  },
  {
    id: '2',
    date: 'Feb 1, 2026',
    period: 'Feb 1 - Feb 28, 2026',
    amount: '$99.00',
    status: 'Paid',
    url: '#',
  },
  {
    id: '3',
    date: 'Jan 1, 2026',
    period: 'Jan 1 - Jan 31, 2026',
    amount: '$99.00',
    status: 'Paid',
    url: '#',
  },
  {
    id: '4',
    date: 'Dec 1, 2025',
    period: 'Dec 1 - Dec 31, 2025',
    amount: '$79.00',
    status: 'Paid',
    url: '#',
  },
  {
    id: '5',
    date: 'Nov 1, 2025',
    period: 'Nov 1 - Nov 30, 2025',
    amount: '$79.00',
    status: 'Paid',
    url: '#',
  },
];

const USAGE_METRICS = [
  { label: 'Instances Used', current: 3, limit: 5, unit: 'instances' },
  { label: 'API Calls', current: 2400000, limit: 5000000, unit: 'calls' },
  { label: 'Bandwidth Used', current: 234, limit: 1000, unit: 'GB' },
  { label: 'Storage Used', current: 45, limit: 500, unit: 'GB' },
];

export default function BillingPage() {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [showPaymentMethod, setShowPaymentMethod] = useState(false);

  const currentPlan = PLANS.find((p) => p.id === 'pro')!;
  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };

  return (
    <div className="space-y-8">
      {/* Current Plan Section */}
      <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">
              Current Plan
            </h2>
            <p className="text-gray-400">
              You're currently on the {currentPlan.name} plan
            </p>
          </div>
          <span className="px-4 py-2 rounded-full bg-blue-500/20 text-blue-400 text-sm font-semibold border border-blue-500/30">
            Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div>
            <p className="text-sm text-gray-500 mb-1">Monthly Cost</p>
            <p className="text-3xl font-bold text-white">$99</p>
            <p className="text-xs text-gray-500 mt-1">/month billed monthly</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Renewal Date</p>
            <p className="text-xl font-semibold text-white">April 1, 2026</p>
            <p className="text-xs text-gray-500 mt-1">28 days remaining</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Payment Method</p>
            <p className="text-xl font-semibold text-white">•••• 4242</p>
            <p className="text-xs text-gray-500 mt-1">Visa card</p>
          </div>
        </div>

        <div className="flex gap-4">
          <button className="px-6 py-2 rounded-lg border border-[#1f1f2e] text-white hover:bg-[#1f1f2e] transition-all font-medium">
            Upgrade Plan
          </button>
          <button
            onClick={() => setShowPaymentMethod(!showPaymentMethod)}
            className="px-6 py-2 rounded-lg border border-[#1f1f2e] text-white hover:bg-[#1f1f2e] transition-all font-medium"
          >
            Update Payment
          </button>
          <button className="px-6 py-2 rounded-lg border border-[#1f1f2e] text-white hover:bg-[#1f1f2e] transition-all font-medium">
            Manage Billing Portal
          </button>
        </div>
      </div>

      {/* Payment Method Section */}
      {showPaymentMethod && (
        <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8">
          <h3 className="text-lg font-bold text-white mb-6">Payment Method</h3>
          <div className="bg-[#0a0a0f] rounded-lg p-6 border border-[#1f1f2e] mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                VISA
              </div>
              <div>
                <p className="text-white font-semibold">Visa Ending in 4242</p>
                <p className="text-sm text-gray-500">Expires 12/2027</p>
              </div>
            </div>
          </div>
          <button className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all">
            Update Card
          </button>
        </div>
      )}

      {/* Usage Metrics */}
      <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8">
        <h3 className="text-lg font-bold text-white mb-6">Usage This Billing Period</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {USAGE_METRICS.map((metric) => {
            const percentage = (metric.current / metric.limit) * 100;
            const isWarning = percentage > 75;
            return (
              <div key={metric.label}>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-white">
                      {metric.label}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatNumber(metric.current)} / {formatNumber(metric.limit)} {metric.unit}
                    </p>
                  </div>
                  {isWarning && (
                    <AlertCircle size={18} className="text-yellow-400" />
                  )}
                </div>
                <div className="w-full h-2 bg-[#1f1f2e] rounded-full overflow-hidden">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all',
                      percentage > 90
                        ? 'bg-red-500'
                        : percentage > 75
                          ? 'bg-yellow-500'
                          : 'bg-blue-500'
                    )}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Plans Comparison */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6">Compare Plans</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                'rounded-xl border transition-all relative',
                plan.current
                  ? 'border-blue-500/50 bg-blue-500/10'
                  : 'border-[#1f1f2e] bg-[#111118] hover:border-purple-500/30'
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-semibold">
                  Most Popular
                </div>
              )}

              <div className="p-6">
                {/* Plan Header */}
                <div className="mb-6">
                  <h4 className="text-xl font-bold text-white mb-1">
                    {plan.name}
                  </h4>
                  <p className="text-sm text-gray-400 mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-gray-400">/month</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-6 pb-6 border-b border-[#1f1f2e]">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <Check size={16} className="text-green-400 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <button
                  onClick={() => setSelectedPlan(plan.id)}
                  className={cn(
                    'w-full py-2 rounded-lg font-medium transition-all',
                    plan.current
                      ? 'border border-blue-500/50 text-blue-400 bg-blue-500/10'
                      : 'border border-[#1f1f2e] text-white hover:bg-[#1f1f2e]'
                  )}
                >
                  {plan.current ? 'Current Plan' : `Upgrade to ${plan.name}`}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Invoice History */}
      <div className="rounded-xl border border-[#1f1f2e] bg-[#111118] p-8">
        <h3 className="text-lg font-bold text-white mb-6">Invoice History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1f1f2e]">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">
                  Period
                </th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">
                  Amount
                </th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">
                  Status
                </th>
                <th className="text-right py-3 px-4 text-gray-400 font-medium">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-b border-[#1f1f2e] hover:bg-[#1f1f2e]/50 transition-all"
                >
                  <td className="py-4 px-4 text-white font-medium">
                    {invoice.date}
                  </td>
                  <td className="py-4 px-4 text-gray-400">{invoice.period}</td>
                  <td className="py-4 px-4 text-white font-semibold">
                    {invoice.amount}
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400 border border-green-500/30">
                      {invoice.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-all">
                      <Download size={16} />
                      <span className="text-xs">Download</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Help Section */}
      <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 p-8">
        <h3 className="text-lg font-bold text-purple-300 mb-4">Need Help with Billing?</h3>
        <p className="text-gray-300 mb-6">
          Have questions about your plan or need to modify your subscription? Our support team is here to help.
        </p>
        <button className="inline-flex items-center gap-2 px-6 py-2 rounded-lg border border-purple-500/30 text-purple-300 hover:bg-purple-500/10 transition-all font-medium">
          Contact Support
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
