import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Coffee,
  Car,
  ShoppingBag,
  Home,
  Smartphone,
  Heart,
  GraduationCap,
  Film,
  Plus,
  TrendingUp,
  TrendingDown,
  Edit2,
} from 'lucide-react';

const categories = [
  { 
    id: 1, 
    name: 'Ăn uống', 
    icon: Coffee, 
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-700',
    budget: 5000000,
    spent: 4500000,
    transactions: 45,
    trend: -5,
  },
  { 
    id: 2, 
    name: 'Di chuyển', 
    icon: Car, 
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700',
    budget: 3000000,
    spent: 2000000,
    transactions: 28,
    trend: 8,
  },
  { 
    id: 3, 
    name: 'Mua sắm', 
    icon: ShoppingBag, 
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-700',
    budget: 4000000,
    spent: 3500000,
    transactions: 12,
    trend: 15,
  },
  { 
    id: 4, 
    name: 'Nhà cửa', 
    icon: Home, 
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-50',
    textColor: 'text-green-700',
    budget: 6000000,
    spent: 5000000,
    transactions: 8,
    trend: -2,
  },
  { 
    id: 5, 
    name: 'Dịch vụ', 
    icon: Smartphone, 
    color: 'from-indigo-500 to-purple-500',
    bgColor: 'bg-indigo-50',
    textColor: 'text-indigo-700',
    budget: 1500000,
    spent: 1200000,
    transactions: 15,
    trend: 3,
  },
  { 
    id: 6, 
    name: 'Sức khỏe', 
    icon: Heart, 
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-50',
    textColor: 'text-pink-700',
    budget: 2000000,
    spent: 1500000,
    transactions: 6,
    trend: -10,
  },
  { 
    id: 7, 
    name: 'Giáo dục', 
    icon: GraduationCap, 
    color: 'from-yellow-500 to-orange-500',
    bgColor: 'bg-yellow-50',
    textColor: 'text-yellow-700',
    budget: 3000000,
    spent: 2500000,
    transactions: 9,
    trend: 5,
  },
  { 
    id: 8, 
    name: 'Giải trí', 
    icon: Film, 
    color: 'from-red-500 to-pink-500',
    bgColor: 'bg-red-50',
    textColor: 'text-red-700',
    budget: 2500000,
    spent: 1800000,
    transactions: 18,
    trend: 12,
  },
];

export function Categories() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <CardContent className="p-6 relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl mb-2">Quản lý danh mục</h2>
              <p className="opacity-90">Theo dõi và quản lý ngân sách cho từng danh mục chi tiêu</p>
            </div>
            <Button className="bg-white text-purple-600 hover:bg-white/90">
              <Plus className="w-4 h-4 mr-2" />
              Thêm danh mục
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Category Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {categories.map((category) => {
          const Icon = category.icon;
          const percentage = Math.round((category.spent / category.budget) * 100);
          const isOverBudget = percentage > 100;
          const remaining = category.budget - category.spent;

          return (
            <Card key={category.id} className="border-0 shadow-lg hover:shadow-xl transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-4 rounded-xl bg-gradient-to-br ${category.color}`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{category.name}</CardTitle>
                      <p className="text-sm text-gray-500 mt-1">
                        {category.transactions} giao dịch
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-600">
                    <Edit2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Budget Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Đã chi</span>
                    <span className={isOverBudget ? 'text-red-600' : 'text-gray-900'}>
                      ₫{category.spent.toLocaleString('vi-VN')} / ₫{category.budget.toLocaleString('vi-VN')}
                    </span>
                  </div>
                  <Progress 
                    value={Math.min(percentage, 100)} 
                    className={`h-3 ${isOverBudget ? '[&>div]:bg-red-500' : '[&>div]:bg-gradient-to-r [&>div]:from-purple-600 [&>div]:to-pink-600'}`}
                  />
                  <div className="flex items-center justify-between text-sm">
                    <span className={isOverBudget ? 'text-red-600' : 'text-gray-600'}>
                      {percentage}% đã sử dụng
                    </span>
                    <span className={remaining >= 0 ? 'text-green-600' : 'text-red-600'}>
                      {remaining >= 0 ? 'Còn lại' : 'Vượt'}: ₫{Math.abs(remaining).toLocaleString('vi-VN')}
                    </span>
                  </div>
                </div>

                {/* Trend */}
                <div className={`flex items-center justify-between p-3 rounded-lg ${category.bgColor}`}>
                  <span className={`text-sm ${category.textColor}`}>So với tháng trước</span>
                  <div className={`flex items-center gap-1 ${category.trend > 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {category.trend > 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span className="text-sm">
                      {Math.abs(category.trend)}%
                    </span>
                  </div>
                </div>

                {/* Warning if over budget */}
                {isOverBudget && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    ⚠️ Đã vượt ngân sách! Hãy xem xét điều chỉnh chi tiêu.
                  </div>
                )}

                {/* Warning if close to budget */}
                {!isOverBudget && percentage >= 80 && (
                  <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded-lg text-sm">
                    ℹ️ Sắp đạt ngưỡng ngân sách ({percentage}%)
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Summary Card */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Tổng quan tất cả danh mục</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-2">Tổng ngân sách</p>
              <p className="text-2xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                ₫{categories.reduce((sum, cat) => sum + cat.budget, 0).toLocaleString('vi-VN')}
              </p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-2">Tổng đã chi</p>
              <p className="text-2xl bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                ₫{categories.reduce((sum, cat) => sum + cat.spent, 0).toLocaleString('vi-VN')}
              </p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
              <p className="text-sm text-gray-600 mb-2">Còn lại</p>
              <p className="text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                ₫{categories.reduce((sum, cat) => sum + (cat.budget - cat.spent), 0).toLocaleString('vi-VN')}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}