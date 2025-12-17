import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Target,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  ShoppingBag,
  Coffee,
  Home,
  Car,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useState } from 'react';
import { AddExpenseDialog } from '@/components/AddExpenseDialog';

const monthlyData = [
  { month: 'T1', income: 15000000, expense: 12000000 },
  { month: 'T2', income: 16000000, expense: 11500000 },
  { month: 'T3', income: 15500000, expense: 13000000 },
  { month: 'T4', income: 17000000, expense: 12500000 },
  { month: 'T5', income: 16500000, expense: 14000000 },
  { month: 'T6', income: 18000000, expense: 13500000 },
];

const categoryData = [
  { name: 'Ăn uống', value: 4500000, color: '#FF6384' },
  { name: 'Di chuyển', value: 2000000, color: '#36A2EB' },
  { name: 'Mua sắm', value: 3500000, color: '#FFCE56' },
  { name: 'Nhà cửa', value: 5000000, color: '#4BC0C0' },
  { name: 'Giải trí', value: 1500000, color: '#9966FF' },
];

const recentTransactions = [
  { id: 1, name: 'Cà phê sáng', category: 'Ăn uống', amount: -45000, date: '13/11/2025', icon: Coffee, color: 'from-orange-500 to-red-500' },
  { id: 2, name: 'Xăng xe', category: 'Di chuyển', amount: -500000, date: '12/11/2025', icon: Car, color: 'from-blue-500 to-cyan-500' },
  { id: 3, name: 'Mua quần áo', category: 'Mua sắm', amount: -1200000, date: '11/11/2025', icon: ShoppingBag, color: 'from-purple-500 to-pink-500' },
  { id: 4, name: 'Tiền nhà tháng 11', category: 'Nhà cửa', amount: -5000000, date: '10/11/2025', icon: Home, color: 'from-green-500 to-emerald-500' },
];

export function DashboardOverview() {
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm opacity-90">Tổng thu nhập</CardTitle>
            <TrendingUp className="w-5 h-5" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl">₫18.000.000</div>
            <p className="text-xs opacity-90 mt-1 flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" />
              +12% so với tháng trước
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-500 to-red-500 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm opacity-90">Tổng chi tiêu</CardTitle>
            <TrendingDown className="w-5 h-5" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl">₫13.500.000</div>
            <p className="text-xs opacity-90 mt-1 flex items-center gap-1">
              <ArrowDownRight className="w-3 h-3" />
              -3% so với tháng trước
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-emerald-500 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm opacity-90">Số dư</CardTitle>
            <Wallet className="w-5 h-5" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl">₫4.500.000</div>
            <p className="text-xs opacity-90 mt-1">
              Còn lại tháng này
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-cyan-500 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm opacity-90">Mục tiêu tiết kiệm</CardTitle>
            <Target className="w-5 h-5" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl">75%</div>
            <p className="text-xs opacity-90 mt-1">
              7.5/10 triệu đồng
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-3">
            <Button 
              onClick={() => setIsAddExpenseOpen(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Thêm chi tiêu
            </Button>
            <Button variant="outline" className="border-purple-200 text-purple-700 hover:bg-purple-50">
              <TrendingUp className="w-4 h-4 mr-2" />
              Thêm thu nhập
            </Button>
            <Button variant="outline" className="border-green-200 text-green-700 hover:bg-green-50">
              <Target className="w-4 h-4 mr-2" />
              Đặt mục tiêu
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Income vs Expense Chart */}
        <Card className="border-0 shadow-lg lg:col-span-2">
          <CardHeader>
            <CardTitle>Thu nhập & Chi tiêu 6 tháng gần đây</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `${value / 1000000}M`} />
                <Tooltip 
                  formatter={(value: number) => `₫${value.toLocaleString('vi-VN')}`}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="income" fill="url(#colorIncome)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="expense" fill="url(#colorExpense)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#ea580c" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Pie Chart */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Chi tiêu theo danh mục</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `₫${value.toLocaleString('vi-VN')}`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {categoryData.map((cat) => (
                <div key={cat.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
                    <span>{cat.name}</span>
                  </div>
                  <span className="text-gray-600">₫{cat.value.toLocaleString('vi-VN')}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Giao dịch gần đây</CardTitle>
            <Button variant="ghost" className="text-purple-600">Xem tất cả</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTransactions.map((transaction) => {
              const Icon = transaction.icon;
              return (
                <div key={transaction.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${transaction.color}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p>{transaction.name}</p>
                    <p className="text-sm text-gray-500">{transaction.category} • {transaction.date}</p>
                  </div>
                  <div className="text-red-600">
                    {transaction.amount < 0 ? '-' : '+'}₫{Math.abs(transaction.amount).toLocaleString('vi-VN')}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <AddExpenseDialog 
        isOpen={isAddExpenseOpen}
        onClose={() => setIsAddExpenseOpen(false)}
      />
    </div>
  );
}