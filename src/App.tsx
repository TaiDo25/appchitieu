import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Toaster } from 'sonner';

// Import Pages (từ thư mục pages chuẩn)
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import DashboardPage from '@/pages/DashboardPage';

// Import Components (từ thư mục components chuẩn)
import { FloatingChatButton } from '@/components/FloatingChatButton';
import { ChatBox } from '@/components/ChatBox';

// Component con để sử dụng được hook useNavigate (vì useNavigate phải nằm trong BrowserRouter)
function AppContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
    setIsAuthenticated(true);
    navigate('/dashboard'); // Chuyển hướng URL sang /dashboard
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate('/login'); // Chuyển hướng URL về /login
  };

  return (
    <>
      <Routes>
        {/* Nếu chưa đăng nhập thì vào Login, rồi thì vào Dashboard */}
        <Route 
          path="/" 
          element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} 
        />
        
        <Route 
          path="/login" 
          element={
            isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage onLogin={handleLogin} onSwitchToRegister={() => navigate('/register')} />
          } 
        />
        
        <Route 
          path="/register" 
          element={
            isAuthenticated ? <Navigate to="/dashboard" /> : <RegisterPage onRegister={handleLogin} onSwitchToLogin={() => navigate('/login')} />
          } 
        />
        
        <Route 
          path="/dashboard" 
          element={
            isAuthenticated ? <DashboardPage onLogout={handleLogout} /> : <Navigate to="/login" />
          } 
        />
      </Routes>

      {/* Hiển thị Chatbot và Thông báo khi đã đăng nhập */}
      {isAuthenticated && (
        <>
          <FloatingChatButton 
            isOpen={isChatOpen} 
            onClick={() => setIsChatOpen(!isChatOpen)} 
          />
          <ChatBox 
            isOpen={isChatOpen} 
            onClose={() => setIsChatOpen(false)} 
          />
        </>
      )}
      
      {/* Component hiển thị thông báo (Toast) toàn ứng dụng */}
      <Toaster position="top-right" richColors />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}