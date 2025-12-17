import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Coffee,
  Car,
  ShoppingBag,
  Home,
  Smartphone,
  Heart,
  GraduationCap,
  Film,
} from 'lucide-react';
import { toast } from 'sonner';

interface AddExpenseDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const categories = [
  { id: 'food', name: 'Ăn uống', icon: Coffee, color: 'from-orange-500 to-red-500' },
  { id: 'transport', name: 'Di chuyển', icon: Car, color: 'from-blue-500 to-cyan-500' },
  { id: 'shopping', name: 'Mua sắm', icon: ShoppingBag, color: 'from-purple-500 to-pink-500' },
  { id: 'home', name: 'Nhà cửa', icon: Home, color: 'from-green-500 to-emerald-500' },
  { id: 'services', name: 'Dịch vụ', icon: Smartphone, color: 'from-indigo-500 to-purple-500' },
  { id: 'health', name: 'Sức khỏe', icon: Heart, color: 'from-pink-500 to-rose-500' },
  { id: 'education', name: 'Giáo dục', icon: GraduationCap, color: 'from-yellow-500 to-orange-500' },
  { id: 'entertainment', name: 'Giải trí', icon: Film, color: 'from-red-500 to-pink-500' },
];

export function AddExpenseDialog({ isOpen, onClose }: AddExpenseDialogProps) {
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    note: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Đã thêm chi tiêu thành công!', {
      description: `${formData.name} - ₫${parseInt(formData.amount).toLocaleString('vi-VN')}`,
    });
    onClose();
    setFormData({
      name: '',
      amount: '',
      category: '',
      date: new Date().toISOString().split('T')[0],
      note: '',
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Thêm chi tiêu mới
          </DialogTitle>
          <DialogDescription>
            Ghi chép chi tiêu của bạn để theo dõi tốt hơn
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Category Selection */}
          <div className="space-y-3">
            <Label>Danh mục</Label>
            <div className="grid grid-cols-4 gap-3">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = formData.category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, category: cat.id })}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                      isSelected
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${cat.color}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs text-center">{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Expense Details */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Tên chi tiêu</Label>
              <Input
                id="name"
                placeholder="Ví dụ: Cà phê sáng"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Số tiền (₫)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Ngày</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="note">Ghi chú (tùy chọn)</Label>
            <Textarea
              id="note"
              placeholder="Thêm ghi chú về chi tiêu này..."
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              rows={3}
            />
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3 justify-end pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Hủy
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              Thêm chi tiêu
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}