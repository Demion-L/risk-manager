import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppThemeProvider } from './theme';
import { AuthProvider } from './auth/AuthProvider';
import Login from './pages/Login';
import RisksPage from './pages/RiskPage';
import CategoriesPage from './pages/CategoriesPage';
import { ProtectedRoute } from './auth/AuthProvider';

export default function App() {
  return (
    <BrowserRouter>
      <AppThemeProvider>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route
              path="/risks"
              element={
                <ProtectedRoute>
                  <RisksPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/categories"
              element={
                <ProtectedRoute>
                  <CategoriesPage />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/risks" />} />
          </Routes>
        </AuthProvider>
      </AppThemeProvider>
    </BrowserRouter>
  );
}
