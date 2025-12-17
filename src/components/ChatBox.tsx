import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  X,
  Send,
  Bot,
  User,
  Sparkles,
  Minimize2,
  Maximize2,
  PieChart,
  Lightbulb,
} from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'suggestion' | 'analysis';
  data?: any;
}

interface ChatBoxProps {
  isOpen: boolean;
  onClose: () => void;
}

// AI Response System
class SmartChatBot {
  private conversationHistory: string[] = [];
  private userProfile = {
    totalSpent: 15750000,
    monthlyBudget: 20000000,
    topCategory: 'Ăn uống',
    savingsGoal: 5000000,
    currentSavings: 2500000,
  };

  // Keyword patterns for intelligent responses
  private patterns: Record<string, RegExp> = {
    greeting: /^(xin chào|chào|hi|hello|hey|xin chao)/i,
    thanks: /(cảm ơn|cám ơn|thank|thanks|cam on)/i,
    spending: /(chi tiêu|chi phí|tiêu|spend|chi|expense)/i,
    saving: /(tiết kiệm|tiet kiem|save|saving|để dành)/i,
    analysis: /(phân tích|thống kê|thong ke|analyze|report|báo cáo|bao cao)/i,
    help: /(giúp|help|hỗ trợ|ho tro|hướng dẫn|huong dan)/i,
    budget: /(ngân sách|ngan sach|budget|hạn mức|han muc)/i,
    category: /(danh mục|danh muc|category|loại|loai)/i,
    goal: /(mục tiêu|muc tieu|goal|target)/i,
    suggestion: /(gợi ý|goi y|suggest|khuyên|khuyen|advice)/i,
    food: /(ăn|an|món ăn|mon an|food|nhà hàng|nha hang|quán|quan)/i,
    transport: /(đi lại|di lai|xe|transport|grab|taxi)/i,
    shopping: /(mua sắm|mua sam|shop|shopping|quần áo|quan ao)/i,
    entertainment: /(giải trí|giai tri|entertainment|game|phim|film)/i,
    thisMonth: /(tháng này|thang nay|this month|hiện tại|hien tai)/i,
    lastMonth: /(tháng trước|thang truoc|last month)/i,
    compare: /(so sánh|so sanh|compare|khác|khac|difference)/i,
    reduce: /(giảm|giam|reduce|cắt giảm|cat giam|tiết kiệm|tiet kiem)/i,
    increase: /(tăng|tang|increase|nhiều hơn|nhieu hon)/i,
    howMuch: /(bao nhiêu|bao nhieu|how much|얼마)/i,
  };

  analyzeQuery(query: string): string[] {
    const matches: string[] = [];
    for (const [key, pattern] of Object.entries(this.patterns)) {
      if (pattern.test(query)) {
        matches.push(key);
      }
    }
    return matches;
  }

  generateResponse(userMessage: string): Message {
    this.conversationHistory.push(userMessage);
    const keywords = this.analyzeQuery(userMessage.toLowerCase());
    
    let responseText = '';
    let messageType: 'text' | 'suggestion' | 'analysis' = 'text';
    let messageData: any = null;

    // Greeting responses
    if (keywords.includes('greeting')) {
      const greetings = [
        '🌟 Xin chào! Tôi là trợ lý AI của SpendWise. Tôi có thể giúp bạn quản lý chi tiêu hiệu quả hơn. Bạn muốn tôi phân tích gì?',
        '👋 Chào bạn! Rất vui được hỗ trợ bạn. Hãy cho tôi biết bạn cần giúp gì về tài chính nhé!',
        '✨ Hello! Tôi đã sẵn sàng để giúp bạn kiểm soát chi tiêu tốt hơn. Có điều gì tôi có thể hỗ trợ?',
      ];
      return this.createMessage(greetings[Math.floor(Math.random() * greetings.length)]);
    }

    // Thanks responses
    if (keywords.includes('thanks')) {
      const thanksResponses = [
        '😊 Không có gì! Tôi luôn sẵn sàng hỗ trợ bạn. Có gì cần thêm không?',
        '💙 Rất vui được giúp đỡ! Đừng ngại hỏi tôi bất cứ lúc nào nhé!',
        '🌟 Luôn sẵn lòng! Chúc bạn quản lý tài chính thành công!',
      ];
      return this.createMessage(thanksResponses[Math.floor(Math.random() * thanksResponses.length)]);
    }

    // Complex analysis for spending + this month
    if (keywords.includes('spending') && keywords.includes('thisMonth')) {
      const spentPercent = Math.round((this.userProfile.totalSpent / this.userProfile.monthlyBudget) * 100);
      responseText = `📊 **Phân tích chi tiêu tháng này:**\n\n` +
        `💰 Tổng chi: ${this.formatMoney(this.userProfile.totalSpent)}\n` +
        `🎯 Ngân sách: ${this.formatMoney(this.userProfile.monthlyBudget)}\n` +
        `📈 Đã dùng: ${spentPercent}% ngân sách\n\n` +
        `${spentPercent > 80 ? '⚠️ Cảnh báo: Bạn đã chi gần hết ngân sách!' : 
          spentPercent > 60 ? '⚡ Chú ý: Chi tiêu đang ở mức cao!' : 
          '✅ Tốt lắm! Chi tiêu đang trong tầm kiểm soát!'}\n\n` +
        `🔝 Danh mục chi nhiều nhất: **${this.userProfile.topCategory}**\n\n` +
        `💡 **Gợi ý:** ${this.getSpendingSuggestion(spentPercent)}`;
      messageType = 'analysis';
      messageData = { spentPercent, remaining: this.userProfile.monthlyBudget - this.userProfile.totalSpent };
    }
    // Analysis request
    else if (keywords.includes('analysis') || (keywords.includes('spending') && keywords.includes('category'))) {
      const categories = [
        { name: 'Ăn uống', amount: 6500000, percent: 41, trend: 'up' },
        { name: 'Di chuyển', amount: 3200000, percent: 20, trend: 'down' },
        { name: 'Mua sắm', amount: 2800000, percent: 18, trend: 'up' },
        { name: 'Giải trí', amount: 2000000, percent: 13, trend: 'same' },
        { name: 'Khác', amount: 1250000, percent: 8, trend: 'down' },
      ];
      
      responseText = `📊 **Phân tích chi tiêu theo danh mục:**\n\n`;
      categories.forEach(cat => {
        const icon = cat.trend === 'up' ? '📈' : cat.trend === 'down' ? '📉' : '➡️';
        responseText += `${icon} **${cat.name}**: ${this.formatMoney(cat.amount)} (${cat.percent}%)\n`;
      });
      
      responseText += `\n💡 **Nhận xét:**\n` +
        `• Chi tiêu "Ăn uống" đang chiếm tỷ trọng lớn (41%)\n` +
        `• Có thể giảm 20% chi tiêu ăn uống để tiết kiệm ${this.formatMoney(1300000)}/tháng\n` +
        `• Chi "Di chuyển" đang giảm - xu hướng tích cực! ✅`;
      messageType = 'analysis';
    }
    // Saving related
    else if (keywords.includes('saving')) {
      const savedPercent = Math.round((this.userProfile.currentSavings / this.userProfile.savingsGoal) * 100);
      const remaining = this.userProfile.savingsGoal - this.userProfile.currentSavings;
      
      if (keywords.includes('goal')) {
        responseText = `🎯 **Mục tiêu tiết kiệm của bạn:**\n\n` +
          `💰 Đã tiết kiệm: ${this.formatMoney(this.userProfile.currentSavings)}\n` +
          `🎯 Mục tiêu: ${this.formatMoney(this.userProfile.savingsGoal)}\n` +
          `📊 Hoàn thành: ${savedPercent}%\n` +
          `⏳ Còn lại: ${this.formatMoney(remaining)}\n\n` +
          `💡 Với tốc độ hiện tại, bạn cần khoảng 3 tháng nữa để đạt mục tiêu!\n\n` +
          `**Gợi ý tăng tốc:**\n` +
          `✅ Giảm 30% chi ăn uống ngoài → Tiết kiệm ${this.formatMoney(1950000)}/tháng\n` +
          `✅ Hạn chế mua sắm không cần thiết → Tiết kiệm ${this.formatMoney(1000000)}/tháng`;
      } else if (keywords.includes('suggestion') || keywords.includes('howMuch')) {
        responseText = `💰 **Kế hoạch tiết kiệm thông minh:**\n\n` +
          `🎯 Quy tắc 50/30/20:\n` +
          `• 50% cho chi tiêu thiết yếu: ${this.formatMoney(10000000)}\n` +
          `• 30% cho chi tiêu cá nhân: ${this.formatMoney(6000000)}\n` +
          `• 20% cho tiết kiệm: ${this.formatMoney(4000000)}\n\n` +
          `📈 Bạn đang tiết kiệm ${this.formatMoney(2500000)}/tháng\n` +
          `✨ Khuyến nghị: Tăng lên ${this.formatMoney(4000000)}/tháng để đạt mục tiêu nhanh hơn!`;
      } else {
        responseText = `💡 **Mẹo tiết kiệm hiệu quả:**\n\n` +
          `1️⃣ **Nấu ăn tại nhà:** Có thể tiết kiệm ~${this.formatMoney(2000000)}/tháng\n` +
          `2️⃣ **Sử dụng giao thông công cộng:** Giảm chi phí di chuyển 40%\n` +
          `3️⃣ **Mua sắm có kế hoạch:** Tránh mua sắm tự nhiên, tiết kiệm 30%\n` +
          `4️⃣ **Tìm deals & khuyến mãi:** Dùng voucher, cashback\n` +
          `5️⃣ **Theo dõi chi tiêu hàng ngày:** Nhận biết thói quen xấu\n\n` +
          `🎯 Áp dụng ngay để tăng quỹ tiết kiệm lên 50%!`;
      }
      messageType = 'suggestion';
    }
    // Budget questions
    else if (keywords.includes('budget')) {
      const remaining = this.userProfile.monthlyBudget - this.userProfile.totalSpent;
      const daysLeft = 30 - new Date().getDate();
      const dailyBudget = Math.floor(remaining / daysLeft);
      
      responseText = `💳 **Tình hình ngân sách:**\n\n` +
        `💰 Ngân sách tháng: ${this.formatMoney(this.userProfile.monthlyBudget)}\n` +
        `📊 Đã chi: ${this.formatMoney(this.userProfile.totalSpent)}\n` +
        `✅ Còn lại: ${this.formatMoney(remaining)}\n\n` +
        `⏰ Số ngày còn lại: ${daysLeft} ngày\n` +
        `💵 Ngân sách mỗi ngày: ~${this.formatMoney(dailyBudget)}/ngày\n\n` +
        `${dailyBudget < 200000 ? 
          '⚠️ Cảnh báo: Ngân sách hàng ngày đang thấp! Cân nhắc giảm chi tiêu không cần thiết.' :
          '✅ Tốt! Bạn vẫn còn khoảng trống để chi tiêu hợp lý.'}`;
    }
    // Category specific questions
    else if (keywords.includes('food')) {
      responseText = `🍜 **Phân tích chi tiêu Ăn uống:**\n\n` +
        `💰 Tổng chi: ${this.formatMoney(6500000)}/tháng\n` +
        `📊 Chiếm: 41% tổng chi tiêu\n` +
        `📈 Xu hướng: Tăng 15% so với tháng trước\n\n` +
        `⚠️ **Lưu ý:** Đây là danh mục chi nhiều nhất!\n\n` +
        `💡 **Cách giảm chi phí:**\n` +
        `✅ Nấu ăn tại nhà 4-5 ngày/tuần: Tiết kiệm ~${this.formatMoney(1500000)}\n` +
        `✅ Mang cơm trưa đi làm: Tiết kiệm ~${this.formatMoney(800000)}\n` +
        `✅ Hạn chế order đồ ăn đêm: Tiết kiệm ~${this.formatMoney(400000)}\n` +
        `✅ Tận dụng khuyến mãi apps: Tiết kiệm ~${this.formatMoney(300000)}`;
    }
    // Comparison
    else if (keywords.includes('compare') || keywords.includes('lastMonth')) {
      responseText = `📊 **So sánh với tháng trước:**\n\n` +
        `📉 Chi tiêu: ${this.formatMoney(15750000)} (Giảm 5%) ✅\n` +
        `📈 Tiết kiệm: ${this.formatMoney(2500000)} (Tăng 15%) 🎉\n\n` +
        `**Các danh mục:**\n` +
        `• Ăn uống: Tăng 8% ⬆️\n` +
        `• Di chuyển: Giảm 12% ✅\n` +
        `• Mua sắm: Giảm 20% ✅\n` +
        `• Giải trí: Tương đương ➡️\n\n` +
        `🌟 **Kết luận:** Xu hướng tích cực! Bạn đang quản lý tốt hơn tháng trước!`;
    }
    // Reduce spending
    else if (keywords.includes('reduce') || keywords.includes('suggestion')) {
      responseText = `💡 **Top 5 cách giảm chi tiêu hiệu quả:**\n\n` +
        `1️⃣ **Quy tắc 24 giờ** 🕐\n` +
        `   Chờ 24h trước khi mua gì đó > ${this.formatMoney(500000)}\n` +
        `   Tiết kiệm dự kiến: ~${this.formatMoney(1200000)}/tháng\n\n` +
        `2️⃣ **Challenge "No Spend Weekend"** 🎯\n` +
        `   1 cuối tuần/tháng không chi tiêu\n` +
        `   Tiết kiệm: ~${this.formatMoney(800000)}/tháng\n\n` +
        `3️⃣ **Meal Prep Sunday** 🍱\n` +
        `   Chuẩn bị đồ ăn tuần\n` +
        `   Tiết kiệm: ~${this.formatMoney(1500000)}/tháng\n\n` +
        `4️⃣ **Unsubscribe không dùng** 📱\n` +
        `   Hủy dịch vụ không cần thiết\n` +
        `   Tiết kiệm: ~${this.formatMoney(300000)}/tháng\n\n` +
        `5️⃣ **So sánh giá trước khi mua** 🔍\n` +
        `   Dùng apps so sánh giá\n` +
        `   Tiết kiệm: ~${this.formatMoney(500000)}/tháng\n\n` +
        `🎉 Tổng tiết kiệm tiềm năng: **${this.formatMoney(4300000)}/tháng**`;
      messageType = 'suggestion';
    }
    // Help/Guide
    else if (keywords.includes('help')) {
      responseText = `🤖 **Tôi có thể giúp bạn:**\n\n` +
        `📊 **Phân tích chi tiêu:**\n` +
        `"Phân tích chi tiêu tháng này"\n` +
        `"Chi tiêu theo danh mục"\n\n` +
        `💰 **Tiết kiệm:**\n` +
        `"Gợi ý tiết kiệm"\n` +
        `"Mục tiêu tiết kiệm"\n\n` +
        `📈 **Thống kê:**\n` +
        `"So sánh với tháng trước"\n` +
        `"Xu hướng chi tiêu"\n\n` +
        `🎯 **Ngân sách:**\n` +
        `"Tình hình ngân sách"\n` +
        `"Còn chi được bao nhiêu"\n\n` +
        `💡 Hãy thử hỏi tôi bất cứ điều gì!`;
    }
    // Default intelligent responses based on keywords
    else {
      const intelligentResponses = [
        `🤔 Tôi hiểu bạn quan tâm đến ${keywords.length > 0 ? this.getKeywordContext(keywords) : 'quản lý tài chính'}. ` +
        `Hãy cụ thể hơn để tôi có thể hỗ trợ bạn tốt nhất! Ví dụ:\n\n` +
        `• "Phân tích chi tiêu tháng này"\n` +
        `• "Gợi ý tiết kiệm cho tôi"\n` +
        `• "Mục tiêu tiết kiệm của tôi"\n` +
        `• "So sánh với tháng trước"`,
        
        `💭 Câu hỏi hay đấy! Để tôi có thể tư vấn chính xác hơn, bạn muốn biết:\n` +
        `1. Phân tích chi tiêu chi tiết? 📊\n` +
        `2. Cách tiết kiệm hiệu quả? 💰\n` +
        `3. Lời khuyên về ngân sách? 💳\n` +
        `4. So sánh xu hướng? 📈`,
        
        `✨ Tôi có thể giúp bạn nhiều hơn nếu bạn cho tôi biết rõ hơn! Thử hỏi:\n` +
        `• Chi tiết về một danh mục cụ thể\n` +
        `• Kế hoạch tiết kiệm\n` +
        `• Phân tích chi tiêu\n` +
        `• Mẹo quản lý tài chính`,
      ];
      
      responseText = intelligentResponses[Math.floor(Math.random() * intelligentResponses.length)];
    }

    return this.createMessage(responseText, messageType, messageData);
  }

  private getKeywordContext(keywords: string[]): string {
    if (keywords.includes('spending')) return 'chi tiêu';
    if (keywords.includes('saving')) return 'tiết kiệm';
    if (keywords.includes('budget')) return 'ngân sách';
    if (keywords.includes('analysis')) return 'phân tích';
    return 'tài chính cá nhân';
  }

  private getSpendingSuggestion(percent: number): string {
    if (percent > 90) {
      return 'Hãy dừng chi tiêu không cần thiết ngay! Chỉ chi cho nhu cầu thiết yếu trong những ngày còn lại.';
    } else if (percent > 80) {
      return 'Cân nhắc kỹ mọi khoản chi. Ưu tiên những gì thực sự cần thiết.';
    } else if (percent > 60) {
      return 'Hãy tiếp tục theo dõi chi tiêu và tránh các khoản lớn không cần thiết.';
    } else {
      return 'Bạn đang làm rất tốt! Duy trì thói quen này và có thể tăng quỹ tiết kiệm.';
    }
  }

  private formatMoney(amount: number): string {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  }

  private createMessage(text: string, type: 'text' | 'suggestion' | 'analysis' = 'text', data: any = null): Message {
    return {
      id: Date.now(),
      text,
      sender: 'bot',
      timestamp: new Date(),
      type,
      data,
    };
  }
}

const initialMessages: Message[] = [
  {
    id: 1,
    text: '👋 Xin chào! Tôi là **Trợ lý AI thông minh** của SpendWise.\n\n💡 Tôi có thể:\n• Phân tích chi tiêu chi tiết của bạn\n• Đưa ra lời khuyên tiết kiệm cá nhân hóa\n• So sánh xu hướng chi tiêu\n• Gợi ý quản lý ngân sách hiệu quả\n\n✨ Hãy thử hỏi tôi: "Phân tích chi tiêu tháng này" hoặc "Gợi ý tiết kiệm cho tôi"!',
    sender: 'bot',
    timestamp: new Date(),
    type: 'text',
  },
];

export function ChatBox({ isOpen, onClose }: ChatBoxProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatBotRef = useRef(new SmartChatBot());

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate realistic typing delay based on response complexity
    const baseDelay = 800;
    const variableDelay = Math.random() * 1000;
    
    setTimeout(() => {
      const botMessage = chatBotRef.current.generateResponse(inputValue);
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, baseDelay + variableDelay);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickSuggestion = (text: string) => {
    setInputValue(text);
    // Auto send after a short delay
    setTimeout(() => {
      handleSend();
    }, 100);
  };

  const getMessageIcon = (type?: string) => {
    switch (type) {
      case 'analysis':
        return <PieChart className="w-4 h-4 text-blue-500" />;
      case 'suggestion':
        return <Lightbulb className="w-4 h-4 text-yellow-500" />;
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ 
            type: "spring", 
            damping: 25, 
            stiffness: 300,
            duration: 0.3
          }}
          className="fixed bottom-6 right-6 z-50 w-[28rem] max-w-[calc(100vw-3rem)]"
        >
          <Card className="border-0 shadow-2xl overflow-hidden backdrop-blur-sm">
            {/* Header */}
            <CardHeader className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white pb-4 relative overflow-hidden">
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 opacity-30"
                animate={{
                  background: [
                    'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                    'radial-gradient(circle at 100% 100%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                    'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.3) 0%, transparent 50%)',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              
              <div className="flex items-center justify-between relative z-10">
                <motion.div 
                  className="flex items-center gap-3"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <motion.div 
                    className="bg-white/20 backdrop-blur-sm p-2 rounded-xl relative"
                    animate={{ 
                      boxShadow: [
                        '0 0 0 0 rgba(255, 255, 255, 0.4)',
                        '0 0 0 8px rgba(255, 255, 255, 0)',
                        '0 0 0 0 rgba(255, 255, 255, 0)',
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Bot className="w-6 h-6" />
                    <motion.div
                      className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                  <div>
                    <CardTitle className="text-lg">Trợ lý AI Thông minh</CardTitle>
                    <motion.p 
                      className="text-sm text-white/90"
                      animate={{ opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-1.5"></span>
                      Phân tích & Tư vấn
                    </motion.p>
                  </div>
                </motion.div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMinimized(!isMinimized)}
                    className="text-white hover:bg-white/20 transition-all duration-200"
                  >
                    {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    className="text-white hover:bg-white/20 hover:rotate-90 transition-all duration-300"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            <AnimatePresence>
              {!isMinimized && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <CardContent className="p-0">
                    {/* Messages */}
                    <div className="h-[32rem] overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
                      <AnimatePresence mode="popLayout">
                        {messages.map((message, index) => (
                          <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ 
                              type: "spring",
                              damping: 20,
                              stiffness: 300,
                              delay: index * 0.05
                            }}
                            className={`flex gap-3 ${
                              message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                            }`}
                          >
                            <motion.div
                              whileHover={{ scale: 1.1, rotate: 5 }}
                              className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
                                message.sender === 'user'
                                  ? 'bg-gradient-to-br from-purple-600 to-pink-600'
                                  : 'bg-gradient-to-br from-blue-500 to-cyan-500'
                              }`}
                            >
                              {message.sender === 'user' ? (
                                <User className="w-5 h-5 text-white" />
                              ) : (
                                <Bot className="w-5 h-5 text-white" />
                              )}
                            </motion.div>
                            <div
                              className={`flex-1 max-w-[85%] ${
                                message.sender === 'user' ? 'text-right' : 'text-left'
                              }`}
                            >
                              <motion.div
                                whileHover={{ scale: 1.01 }}
                                className={`inline-block px-4 py-3 rounded-2xl shadow-md ${
                                  message.sender === 'user'
                                    ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white'
                                    : message.type === 'analysis'
                                    ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 text-gray-900'
                                    : message.type === 'suggestion'
                                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200 text-gray-900'
                                    : 'bg-white border border-gray-200 text-gray-900'
                                }`}
                              >
                                {message.sender === 'bot' && message.type && (
                                  <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-200">
                                    {getMessageIcon(message.type)}
                                    <span className="text-xs font-semibold uppercase tracking-wide">
                                      {message.type === 'analysis' ? 'Phân tích' : 
                                       message.type === 'suggestion' ? 'Gợi ý' : 'Trả lời'}
                                    </span>
                                  </div>
                                )}
                                <div className="text-sm leading-relaxed whitespace-pre-line">
                                  {message.text}
                                </div>
                              </motion.div>
                              <motion.p 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-xs text-gray-400 mt-1.5 px-2"
                              >
                                {message.timestamp.toLocaleTimeString('vi-VN', {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </motion.p>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>

                      <AnimatePresence>
                        {isTyping && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="flex gap-3"
                          >
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                              <Bot className="w-5 h-5 text-white" />
                            </div>
                            <div className="bg-white border border-gray-200 px-5 py-3 rounded-2xl shadow-md">
                              <div className="flex items-center gap-2">
                                <div className="flex gap-1.5">
                                  {[0, 1, 2].map((i) => (
                                    <motion.div
                                      key={i}
                                      className="w-2.5 h-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                                      animate={{
                                        y: [0, -8, 0],
                                        scale: [1, 1.2, 1],
                                      }}
                                      transition={{
                                        duration: 0.6,
                                        repeat: Infinity,
                                        delay: i * 0.15,
                                      }}
                                    />
                                  ))}
                                </div>
                                <span className="text-xs text-gray-500">Đang phân tích...</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Suggestions */}
                    <motion.div 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="p-3 border-t border-gray-200 bg-gradient-to-r from-purple-50 to-pink-50"
                    >
                      <p className="text-xs text-gray-600 mb-2 px-1 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Câu hỏi gợi ý:
                      </p>
                      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {[
                          { text: 'Phân tích chi tiêu tháng này', icon: '📊', color: 'purple' },
                          { text: 'Gợi ý tiết kiệm', icon: '💡', color: 'green' },
                          { text: 'Tình hình ngân sách', icon: '💰', color: 'blue' },
                          { text: 'Mục tiêu tiết kiệm', icon: '🎯', color: 'orange' },
                        ].map((suggestion, index) => (
                          <motion.button
                            key={index}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleQuickSuggestion(suggestion.text)}
                            className="flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-1.5 whitespace-nowrap"
                            style={{
                              background: suggestion.color === 'purple' 
                                ? 'linear-gradient(135deg, #fae8ff 0%, #f3e8ff 100%)'
                                : suggestion.color === 'green'
                                ? 'linear-gradient(135deg, #dcfce7 0%, #d1fae5 100%)'
                                : suggestion.color === 'blue'
                                ? 'linear-gradient(135deg, #dbeafe 0%, #e0f2fe 100%)'
                                : 'linear-gradient(135deg, #ffedd5 0%, #fed7aa 100%)',
                              color: suggestion.color === 'purple' 
                                ? '#7c3aed'
                                : suggestion.color === 'green'
                                ? '#16a34a'
                                : suggestion.color === 'blue'
                                ? '#2563eb'
                                : '#ea580c'
                            }}
                          >
                            <span>{suggestion.icon}</span>
                            <span>{suggestion.text}</span>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>

                    {/* Input */}
                    <div className="p-4 border-t border-gray-200 bg-white">
                      <div className="flex gap-2">
                        <Input
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          onKeyPress={handleKeyPress}
                          placeholder="Hỏi tôi bất cứ điều gì..."
                          className="flex-1 border-2 border-gray-200 focus:border-purple-400 transition-all duration-200 rounded-xl"
                        />
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            onClick={handleSend}
                            disabled={!inputValue.trim()}
                            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Send className="w-4 h-4" />
                          </Button>
                        </motion.div>
                      </div>
                      <p className="text-xs text-gray-400 mt-2 text-center">
                        Nhấn Enter để gửi • AI phân tích thông minh
                      </p>
                    </div>
                  </CardContent>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}