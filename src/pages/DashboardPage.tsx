import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DashboardOverview } from '@/components/DashboardOverview';
import { ExpenseList } from '@/components/ExpenseList';
import { Statistics } from '@/components/Statistics';
import { Categories } from '@/components/Categories';
import { Settings } from '@/components/Settings';
import { ChatBoxPanel } from '@/components/ChatBoxPanel';
import { Button } from '@/components/ui/button'; // Lưu ý: Nút bấm ở đây là UI component
import {
  LayoutDashboard,
  Receipt,
  BarChart3,
  FolderOpen,
  Settings as SettingsIcon,
  LogOut,
  Wallet,
  Menu,
  X,
  Bot,
  Sparkles,
} from 'lucide-react';

interface DashboardProps {
  onLogout: () => void;
}

type Page = 'overview' | 'expenses' | 'statistics' | 'categories' | 'settings';

export default function DashboardPage({ onLogout }: DashboardProps) {
  const [currentPage, setCurrentPage] = useState<Page>('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'overview' as Page, icon: LayoutDashboard, label: 'Tổng quan' },
    { id: 'expenses' as Page, icon: Receipt, label: 'Chi tiêu' },
    { id: 'statistics' as Page, icon: BarChart3, label: 'Thống kê' },
    { id: 'categories' as Page, icon: FolderOpen, label: 'Danh mục' },
    { id: 'settings' as Page, icon: SettingsIcon, label: 'Cài đặt' },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <DashboardOverview />;
      case 'expenses':
        return <ExpenseList />;
      case 'statistics':
        return <Statistics />;
      case 'categories':
        return <Categories />;
      case 'settings':
        return <Settings />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-purple-600 to-pink-600 text-white transition-transform duration-300 ease-in-out shadow-2xl`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
            >
              <div className="bg-white/20 backdrop-blur-sm p-2 rounded-xl">
                <Wallet className="w-8 h-8" />
              </div>
              <span className="text-xl">SpendWise</span>
            </motion.div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden hover:bg-white/10 p-2 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsSidebarOpen(false);
                  }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-white/20 backdrop-blur-sm shadow-lg'
                      : 'hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="ml-auto w-2 h-2 bg-white rounded-full"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </nav>

          {/* AI Assistant Info */}
          <div className="px-4 py-4 mx-4 mb-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-2 rounded-lg">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm">Trợ lý AI</p>
                <p className="text-xs text-white/70">Luôn sẵn sàng hỗ trợ</p>
              </div>
              <Sparkles className="w-4 h-4 text-yellow-300" />
            </div>
            <p className="text-xs text-white/80">
              Hỏi tôi về chi tiêu, tiết kiệm, và quản lý tài chính →
            </p>
          </div>

          {/* Logout */}
          <div className="p-4 border-t border-white/10">
            <motion.button
              onClick={onLogout}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Đăng xuất</span>
            </motion.button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content Area - 2/3 width */}
      <div className="flex-1 flex flex-col overflow-hidden lg:w-2/3">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden hover:bg-gray-100 p-2 rounded-lg transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div>
                <h1 className="text-2xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {menuItems.find((item) => item.id === currentPage)?.label}
                </h1>
                <p className="text-sm text-gray-500">
                  {new Date().toLocaleDateString('vi-VN', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="hidden md:flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-gray-500">Chi tiêu tháng này</p>
                <p className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  15.750.000₫
                </p>
              </div>
              <div className="w-px h-8 bg-gray-200"></div>
              <div className="text-right">
                <p className="text-xs text-gray-500">Tiết kiệm</p>
                <p className="text-green-600">
                  2.500.000₫
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* AI Chat Panel - Always Visible - 1/3 width */}
      <ChatBoxPanel />
    </div>
  );
}