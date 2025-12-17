import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Plus,
  Search,
  Filter,
  Calendar,
  TrendingDown,
  Coffee,
  Car,
  ShoppingBag,
  Home,
  Smartphone,
  Heart,
  GraduationCap,
  Film,
} from 'lucide-react';
import { AddExpenseDialog } from '@/components/AddExpenseDialog';

const expenses = [
  { id: 1, name: 'Cà phê Highlands', category: 'Ăn uống', amount: 65000, date: '2025-11-13', time: '08:30', icon: Coffee, color: 'from-orange-500 to-red-500', bgColor: 'bg-orange-100', textColor: 'text-orange-700' },
  { id: 2, name: 'Grab đi làm', category: 'Di chuyển', amount: 45000, date: '2025-11-13', time: '07:45', icon: Car, color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-100', textColor: 'text-blue-700' },
  { id: 3, name: 'Ăn trưa', category: 'Ăn uống', amount: 120000, date: '2025-11-12', time: '12:00', icon: Coffee, color: 'from-orange-500 to-red-500', bgColor: 'bg-orange-100', textColor: 'text-orange-700' },
  { id: 4, name: 'Mua quần áo', category: 'Mua sắm', amount: 850000, date: '2025-11-12', time: '19:30', icon: ShoppingBag, color: 'from-purple-500 to-pink-500', bgColor: 'bg-purple-100', textColor: 'text-purple-700' },
  { id: 5, name: 'Tiền điện', category: 'Nhà cửa', amount: 650000, date: '2025-11-11', time: '14:20', icon: Home, color: 'from-green-500 to-emerald-500', bgColor: 'bg-green-100', textColor: 'text-green-700' },
  { id: 6, name: 'Nạp điện thoại', category: 'Dịch vụ', amount: 100000, date: '2025-11-11', time: '10:15', icon: Smartphone, color: 'from-indigo-500 to-purple-500', bgColor: 'bg-indigo-100', textColor: 'text-indigo-700' },
  { id: 7, name: 'Khám bệnh', category: 'Sức khỏe', amount: 500000, date: '2025-11-10', time: '09:00', icon: Heart, color: 'from-pink-500 to-rose-500', bgColor: 'bg-pink-100', textColor: 'text-pink-700' },
  { id: 8, name: 'Mua sách', category: 'Giáo dục', amount: 250000, date: '2025-11-09', time: '16:45', icon: GraduationCap, color: 'from-yellow-500 to-orange-500', bgColor: 'bg-yellow-100', textColor: 'text-yellow-700' },
  { id: 9, name: 'Vé xem phim', category: 'Giải trí', amount: 180000, date: '2025-11-09', time: '20:00', icon: Film, color: 'from-red-500 to-pink-500', bgColor: 'bg-red-100', textColor: 'text-red-700' },
  { id: 10, name: 'Xăng xe', category: 'Di chuyển', amount: 500000, date: '2025-11-08', time: '18:30', icon: Car, color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-100', textColor: 'text-blue-700' },
];

export function ExpenseList() {
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = ['Tất cả', 'Ăn uống', 'Di chuyển', 'Mua sắm', 'Nhà cửa', 'Dịch vụ', 'Sức khỏe', 'Giáo dục', 'Giải trí'];

  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = expense.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          expense.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || selectedCategory === 'Tất cả' || expense.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalExpense = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-red-500 via-orange-500 to-pink-500 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <CardContent className="p-6 relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 mb-2">Tổng chi tiêu tháng này</p>
              <div className="flex items-baseline gap-2">
                <h2 className="text-4xl">₫{totalExpense.toLocaleString('vi-VN')}</h2>
                <TrendingDown className="w-6 h-6" />
              </div>
              <p className="text-sm opacity-90 mt-2">{filteredExpenses.length} giao dịch</p>
            </div>
            <Button 
              onClick={() => setIsAddExpenseOpen(true)}
              className="bg-white text-orange-600 hover:bg-white/90"
            >
              <Plus className="w-4 h-4 mr-2" />
              Thêm mới
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Tìm kiếm chi tiêu..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category || (category === 'Tất cả' && !selectedCategory) ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category === 'Tất cả' ? null : category)}
                  className={selectedCategory === category || (category === 'Tất cả' && !selectedCategory) 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600' 
                    : ''
                  }
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Date Range */}
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1">
                <Calendar className="w-4 h-4 mr-2" />
                Từ ngày
              </Button>
              <Button variant="outline" className="flex-1">
                <Calendar className="w-4 h-4 mr-2" />
                Đến ngày
              </Button>
              <Button variant="outline">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Expense List */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Danh sách chi tiêu</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredExpenses.map((expense) => {
              const Icon = expense.icon;
              const expenseDate = new Date(expense.date);
              const today = new Date();
              const isToday = expenseDate.toDateString() === today.toDateString();
              const yesterday = new Date(today);
              yesterday.setDate(yesterday.getDate() - 1);
              const isYesterday = expenseDate.toDateString() === yesterday.toDateString();

              let dateLabel = expenseDate.toLocaleDateString('vi-VN');
              if (isToday) dateLabel = 'Hôm nay';
              else if (isYesterday) dateLabel = 'Hôm qua';

              return (
                <div
                  key={expense.id}
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-all border border-gray-100 hover:border-purple-200 hover:shadow-md group"
                >
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${expense.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium">{expense.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className={`${expense.bgColor} ${expense.textColor} border-0`}>
                        {expense.category}
                      </Badge>
                      <span className="text-sm text-gray-500">
                        {dateLabel} • {expense.time}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl text-red-600">
                      -₫{expense.amount.toLocaleString('vi-VN')}
                    </div>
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