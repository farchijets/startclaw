'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
  LayoutDashboard,
  Zap,
  CreditCard,
  Settings,
  Key,
  Menu,
  X,
  Bell,
  ChevronDown,
  LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Instances', href: '/dashboard/instances', icon: Zap },
  { label: 'Billing', href: '/dashboard/billing', icon: CreditCard },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
  { label: 'API Keys', href: '/dashboard/settings', icon: Key },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const handleLogout = () => {
    // Next-auth logout would go here
    router.push('/auth/signin');
  };

  const getPageTitle = () => {
    const navItem = NAV_ITEMS.find((item) =>
      pathname.startsWith(item.href)
    );
    return navItem?.label || 'Dashboard';
  };

  return (
    <div className="flex h-screen bg-[#0a0a0f]">
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 bottom-0 z-40 flex flex-col border-r border-[#1f1f2e] bg-[#111118] transition-all duration-300 lg:relative',
          sidebarOpen ? 'w-64' : 'w-0 lg:w-20'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between border-b border-[#1f1f2e] px-6 py-6">
          <div className={cn('font-bold text-xl text-white', !sidebarOpen && 'hidden lg:block')}>
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              SC
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 space-y-2 px-3 py-8">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <button
                key={item.href}
                onClick={() => {
                  router.push(item.href);
                  setSidebarOpen(false);
                }}
                className={cn(
                  'w-full flex items-center gap-4 rounded-lg px-4 py-3 transition-all',
                  isActive
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                    : 'text-gray-400 hover:bg-[#1f1f2e] hover:text-white'
                )}
                title={!sidebarOpen ? item.label : undefined}
              >
                <Icon size={20} />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* User Section */}
        <div className="border-t border-[#1f1f2e] px-3 py-4">
          <button
            onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            className="w-full flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-[#1f1f2e] transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {session?.user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            {sidebarOpen && (
              <>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {session?.user?.name || 'User'}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{session?.user?.email}</p>
                </div>
                <ChevronDown size={16} className="text-gray-400 flex-shrink-0" />
              </>
            )}
          </button>

          {sidebarOpen && userDropdownOpen && (
            <div className="mt-2 space-y-2">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 text-sm text-gray-400 hover:text-red-400 px-4 py-2 transition-all"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="border-b border-[#1f1f2e] bg-[#111118] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden lg:hidden text-gray-400 hover:text-white"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-2xl font-bold text-white">{getPageTitle()}</h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Notifications */}
            <button className="p-2 rounded-lg hover:bg-[#1f1f2e] text-gray-400 hover:text-white transition-all relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* User Dropdown */}
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#1f1f2e] text-gray-400 hover:text-white transition-all">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                {session?.user?.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <ChevronDown size={16} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-[#0a0a0f] p-6">
          {children}
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        />
      )}
    </div>
  );
}
