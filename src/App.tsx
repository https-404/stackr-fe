import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { ThemeProvider } from '@/lib/ThemeProvider';
import { LoginPage } from '@/pages/LoginPage';
import { SignUpPage } from '@/pages/SignUpPage';
import { CompleteProfilePage } from '@/pages/CompleteProfilePage';
import { SelectGamesPage } from '@/pages/SelectGamesPage';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/complete-profile" element={<CompleteProfilePage />} />
          <Route path="/select-games" element={<SelectGamesPage />} />
          <Route path="/dashboard" element={<div className="p-8">Dashboard (Coming Soon)</div>} />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
