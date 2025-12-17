import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

const monthlyData = [
  { month: 'T1', income: 15000000, expense: 12000000, savings: 3000000 },
  { month: 'T2', income: 16000000, expense: 11500000, savings: 4500000 },
  { month: 'T3', income: 15500000, expense: 13000000, savings: 2500000 },
  { month: 'T4', income: 17000000, expense: 12500000, savings: 4500000 },
  { month: 'T5', income: 16500000, expense: 14000000, savings: 2500000 },
  { month: 'T6', income: 18000000, expense: 13500000, savings: 4500000 },
  { month: 'T7', income: 17500000, expense: 13800000, savings: 3700000 },
  { month: 'T8', income: 18500000, expense: 14200000, savings: 4300000 },
  { month: 'T9', income: 17000000, expense: 13000000, savings: 4000000 },
  { month: 'T10', income: 19000000, expense: 14500000, savings: 4500000 },
  { month: 'T11', income: 18000000, expense: 13500000, savings: 4500000 },
];

const categoryData = [
  { name: 'Ăn uống', value: 4500000, color: '#FF6384', percentage: 27 },
  { name: 'Di chuyển', value: 2000000, color: '#36A2EB', percentage: 12 },
  { name: 'Mua sắm', value: 3500000, color: '#FFCE56', percentage: 21 },
  { name: 'Nhà cửa', value: 5000000, color: '#4BC0C0', percentage: 30 },
  { name: 'Giải trí', value: 1500000, color: '#9966FF', percentage: 10 },
];

const weeklyData = [
  { day: 'T2', amount: 450000 },
  { day: 'T3', amount: 320000 },
  { day: 'T4', amount: 580000 },
  { day: 'T5', amount: 410000 },
  { day: 'T6', amount: 650000 },
  { day: 'T7', amount: 890000 },
  { day: 'CN', amount: 720000 },
];

const dailyTrend = [
  { date: '1', amount: 350000 },
  { date: '2', amount: 420000 },
  { date: '3', amount: 280000 },
  { date: '4', amount: 490000 },
  { date: '5', amount: 380000 },
  { date: '6', amount: 520000 },
  { date: '7', amount: 450000 },
  { date: '8', amount: 610000 },
  { date: '9', amount: 390000 },
  { date: '10', amount: 470000 },
  { date: '11', amount: 550000 },
  { date: '12', amount: 420000 },
  { date: '13', amount: 480000 },
];

export function Statistics() {
  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm text-gray-600">Chi tiêu trung bình/ngày</h3>
              <div className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-xs">
                Tháng này
              </div>
            </div>
            <div className="text-3xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              ₫450.000
            </div>
            <p className="text-sm text-gray-500 mt-2">-5% so với tháng trước</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm text-gray-600">Danh mục chi nhiều nhất</h3>
              <div className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
                Top 1
              </div>
            </div>
            <div className="text-3xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Nhà cửa
            </div>
            <p className="text-sm text-gray-500 mt-2">₫5.000.000 (30%)</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm text-gray-600">Tỷ lệ tiết kiệm</h3>
              <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs">
                Mục tiêu: 30%
              </div>
            </div>
            <div className="text-3xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              25%
            </div>
            <p className="text-sm text-gray-500 mt-2">₫4.500.000 đã tiết kiệm</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Tabs */}
      <Tabs defaultValue="monthly" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto">
          <TabsTrigger value="monthly">Theo tháng</TabsTrigger>
          <TabsTrigger value="weekly">Theo tuần</TabsTrigger>
          <TabsTrigger value="category">Theo danh mục</TabsTrigger>
          <TabsTrigger value="trend">Xu hướng</TabsTrigger>
        </TabsList>

        <TabsContent value="monthly" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Biểu đồ thu nhập & chi tiêu theo tháng</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `${value / 1000000}M`} />
                  <Tooltip 
                    formatter={(value: number) => `₫${value.toLocaleString('vi-VN')}`}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Legend />
                  <Bar dataKey="income" fill="url(#colorIncome)" radius={[8, 8, 0, 0]} name="Thu nhập" />
                  <Bar dataKey="expense" fill="url(#colorExpense)" radius={[8, 8, 0, 0]} name="Chi tiêu" />
                  <Bar dataKey="savings" fill="url(#colorSavings)" radius={[8, 8, 0, 0]} name="Tiết kiệm" />
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#ea580c" />
                    </linearGradient>
                    <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#2563eb" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weekly" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Chi tiêu theo ngày trong tuần</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" />
                  <YAxis tickFormatter={(value) => `${value / 1000}K`} />
                  <Tooltip 
                    formatter={(value: number) => `₫${value.toLocaleString('vi-VN')}`}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="#8b5cf6" 
                    fill="url(#colorWeekly)"
                    strokeWidth={2}
                  />
                  <defs>
                    <linearGradient id="colorWeekly" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.8} />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="category" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Phân bổ chi tiêu theo danh mục</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ percentage }) => `${percentage}%`}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => `₫${value.toLocaleString('vi-VN')}`}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Chi tiết danh mục</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryData.map((cat, index) => (
                    <div key={cat.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: cat.color }}></div>
                          <span>{cat.name}</span>
                        </div>
                        <span className="text-gray-600">₫{cat.value.toLocaleString('vi-VN')}</span>
                      </div>
                      <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="absolute top-0 left-0 h-full rounded-full transition-all duration-500"
                          style={{ 
                            width: `${cat.percentage}%`,
                            backgroundColor: cat.color,
                          }}
                        ></div>
                      </div>
                      <div className="text-sm text-gray-500 text-right">{cat.percentage}%</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trend" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Xu hướng chi tiêu 2 tuần gần đây</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={dailyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" label={{ value: 'Ngày', position: 'insideBottom', offset: -5 }} />
                  <YAxis tickFormatter={(value) => `${value / 1000}K`} />
                  <Tooltip 
                    formatter={(value: number) => `₫${value.toLocaleString('vi-VN')}`}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="#ec4899" 
                    strokeWidth={3}
                    dot={{ fill: '#ec4899', r: 5 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}