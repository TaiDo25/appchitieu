import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Camera,
} from 'lucide-react';

export function Settings() {
  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <CardContent className="p-6 relative z-10">
          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="w-24 h-24 border-4 border-white shadow-xl">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" />
                <AvatarFallback>NV</AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 bg-white text-purple-600 p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div>
              <h2 className="text-3xl mb-1">Nguyễn Văn A</h2>
              <p className="opacity-90">nguyenvana@email.com</p>
              <p className="text-sm opacity-80 mt-2">Thành viên từ 01/01/2025</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Settings Tabs */}
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5">
          <TabsTrigger value="profile">
            <User className="w-4 h-4 mr-2" />
            Hồ sơ
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="w-4 h-4 mr-2" />
            Thông báo
          </TabsTrigger>
          <TabsTrigger value="security">
            <Shield className="w-4 h-4 mr-2" />
            Bảo mật
          </TabsTrigger>
          <TabsTrigger value="appearance">
            <Palette className="w-4 h-4 mr-2" />
            Giao diện
          </TabsTrigger>
          <TabsTrigger value="preferences">
            <Globe className="w-4 h-4 mr-2" />
            Tùy chọn
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Thông tin cá nhân</CardTitle>
              <CardDescription>Cập nhật thông tin tài khoản của bạn</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Họ và tên</Label>
                  <Input id="fullName" defaultValue="Nguyễn Văn A" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="nguyenvana@email.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Số điện thoại</Label>
                  <Input id="phone" defaultValue="0912345678" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="birthday">Ngày sinh</Label>
                  <Input id="birthday" type="date" defaultValue="1990-01-01" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Địa chỉ</Label>
                <Input id="address" defaultValue="123 Đường ABC, Quận 1, TP.HCM" />
              </div>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                Lưu thay đổi
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Cài đặt thông báo</CardTitle>
              <CardDescription>Quản lý cách bạn nhận thông báo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4>Thông báo email</h4>
                  <p className="text-sm text-gray-600 mt-1">Nhận thông báo qua email</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4>Thông báo push</h4>
                  <p className="text-sm text-gray-600 mt-1">Nhận thông báo trên trình duyệt</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4>Nhắc nhở ngân sách</h4>
                  <p className="text-sm text-gray-600 mt-1">Cảnh báo khi sắp vượt ngân sách</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4>Báo cáo hàng tuần</h4>
                  <p className="text-sm text-gray-600 mt-1">Nhận tổng hợp chi tiêu hàng tuần</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4>Mẹo tiết kiệm</h4>
                  <p className="text-sm text-gray-600 mt-1">Nhận gợi ý tiết kiệm từ AI</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Đổi mật khẩu</CardTitle>
                <CardDescription>Cập nhật mật khẩu của bạn</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Mật khẩu hiện tại</Label>
                  <Input id="currentPassword" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">Mật khẩu mới</Label>
                  <Input id="newPassword" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmNewPassword">Xác nhận mật khẩu mới</Label>
                  <Input id="confirmNewPassword" type="password" />
                </div>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  Đổi mật khẩu
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Xác thực hai yếu tố</CardTitle>
                <CardDescription>Tăng cường bảo mật tài khoản</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4>Xác thực qua SMS</h4>
                    <p className="text-sm text-gray-600 mt-1">Nhận mã xác thực qua tin nhắn</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4>Ứng dụng xác thực</h4>
                    <p className="text-sm text-gray-600 mt-1">Sử dụng Google Authenticator</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Giao diện</CardTitle>
              <CardDescription>Tùy chỉnh giao diện ứng dụng</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label>Chủ đề</Label>
                <div className="grid grid-cols-3 gap-4">
                  <button className="border-2 border-purple-600 rounded-lg p-4 bg-white">
                    <div className="w-full h-20 bg-gradient-to-br from-white to-gray-100 rounded mb-2"></div>
                    <p className="text-sm">Sáng</p>
                  </button>
                  <button className="border-2 border-gray-200 rounded-lg p-4 bg-white hover:border-purple-600 transition-colors">
                    <div className="w-full h-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded mb-2"></div>
                    <p className="text-sm">Tối</p>
                  </button>
                  <button className="border-2 border-gray-200 rounded-lg p-4 bg-white hover:border-purple-600 transition-colors">
                    <div className="w-full h-20 bg-gradient-to-br from-gray-100 via-white to-gray-800 rounded mb-2"></div>
                    <p className="text-sm">Tự động</p>
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <Label>Màu chủ đạo</Label>
                <div className="flex gap-3">
                  <button className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 border-4 border-white shadow-lg ring-2 ring-purple-600"></button>
                  <button className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 border-4 border-white shadow-lg hover:ring-2 hover:ring-blue-600 transition-all"></button>
                  <button className="w-12 h-12 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 border-4 border-white shadow-lg hover:ring-2 hover:ring-green-600 transition-all"></button>
                  <button className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-600 to-red-600 border-4 border-white shadow-lg hover:ring-2 hover:ring-orange-600 transition-all"></button>
                  <button className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 border-4 border-white shadow-lg hover:ring-2 hover:ring-indigo-600 transition-all"></button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4>Hiệu ứng chuyển động</h4>
                  <p className="text-sm text-gray-600 mt-1">Bật/tắt hiệu ứng animation</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Tùy chọn</CardTitle>
              <CardDescription>Cài đặt tùy chọn ứng dụng</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="currency">Đơn vị tiền tệ</Label>
                <select 
                  id="currency" 
                  className="w-full h-11 px-3 rounded-md border border-gray-200 bg-white"
                >
                  <option value="VND">Việt Nam Đồng (₫)</option>
                  <option value="USD">US Dollar ($)</option>
                  <option value="EUR">Euro (€)</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="language">Ngôn ngữ</Label>
                <select 
                  id="language" 
                  className="w-full h-11 px-3 rounded-md border border-gray-200 bg-white"
                >
                  <option value="vi">Tiếng Việt</option>
                  <option value="en">English</option>
                  <option value="ja">日本語</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateFormat">Định dạng ngày</Label>
                <select 
                  id="dateFormat" 
                  className="w-full h-11 px-3 rounded-md border border-gray-200 bg-white"
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4>Bắt đầu tuần vào</h4>
                  <p className="text-sm text-gray-600 mt-1">Chọn ngày bắt đầu tuần</p>
                </div>
                <select className="h-11 px-3 rounded-md border border-gray-200 bg-white">
                  <option value="monday">Thứ 2</option>
                  <option value="sunday">Chủ nhật</option>
                </select>
              </div>

              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                Lưu tùy chọn
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}