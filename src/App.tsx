import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Toaster } from 'sonner';
import { AuthLayout } from './components/layout/AuthLayout';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Loader2 } from 'lucide-react';

// Lazy load pages
const LoginPage = lazy(() => import('./pages/auth/LoginPage').then(m => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage').then(m => ({ default: m.RegisterPage })));
const CompleteProfilePage = lazy(() => import('./pages/auth/CompleteProfilePage').then(m => ({ default: m.CompleteProfilePage })));
const VerifyEmailPage = lazy(() => import('./pages/auth/VerifyEmailPage').then(m => ({ default: m.VerifyEmailPage })));
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage').then(m => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage').then(m => ({ default: m.ResetPasswordPage })));
const GoogleCallbackPage = lazy(() => import('./pages/auth/GoogleCallbackPage').then(m => ({ default: m.GoogleCallbackPage })));
const ClientDashboard = lazy(() => import('./pages/cliente/DashboardPage').then(m => ({ default: m.ClientDashboard })));
const WizardPage = lazy(() => import('./pages/cliente/WizardPage').then(m => ({ default: m.WizardPage })));
const FamilyGroupPage = lazy(() => import('./pages/cliente/FamilyGroupPage').then(m => ({ default: m.FamilyGroupPage })));
const DocumentsPage = lazy(() => import('./pages/cliente/DocumentsPage').then(m => ({ default: m.DocumentsPage })));
const ClientesPage = lazy(() => import('./pages/abogado/ClientesPage').then(m => ({ default: m.ClientesPage })));
const LawyerDashboard = lazy(() => import('./pages/abogado/DashboardPage').then(m => ({ default: m.LawyerDashboard })));
const ExpedientePage = lazy(() => import('./pages/abogado/ExpedientePage').then(m => ({ default: m.ExpedientePage })));
const CommunicationTemplatesPage = lazy(() => import('./pages/abogado/CommunicationTemplatesPage').then(m => ({ default: m.CommunicationTemplatesPage })));
const StatusExplanationPage = lazy(() => import('./pages/common/StatusExplanationPage').then(m => ({ default: m.StatusExplanationPage })));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
  </div>
);

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center p-4">
    <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
    <p className="text-gray-600 mb-6">Página no encontrada</p>
    <Navigate to="/" />
  </div>
);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster richColors position="top-right" />
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Navigate to="/auth/login" replace />} />
              
              <Route path="/auth" element={<AuthLayout />}>
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route path="complete-profile" element={
                  <ProtectedRoute>
                    <CompleteProfilePage />
                  </ProtectedRoute>
                } />
              </Route>

              <Route element={<AuthLayout />}>
                <Route path="/verify-email" element={<VerifyEmailPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
              </Route>
              
              {/* Ruta del callback de Google requerida por el backend */}
              <Route path="/login/success" element={<GoogleCallbackPage />} />

              {/* Client Routes */}
              <Route 
                path="/cliente" 
                element={
                  <ProtectedRoute allowedRoles={['Cliente']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="dashboard" element={<ClientDashboard />} />
                <Route path="wizard" element={<WizardPage />} />
                <Route path="grupo-familiar" element={<FamilyGroupPage />} />
                <Route path="documentos" element={<DocumentsPage />} />
              </Route>

              {/* Lawyer Routes */}
              <Route 
                path="/abogado" 
                element={
                  <ProtectedRoute allowedRoles={['Abogado', 'admin']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="dashboard" element={<LawyerDashboard />} />
                <Route path="clientes" element={<ClientesPage />} />
                <Route path="expedientes/:id" element={<ExpedientePage />} />
                <Route path="comunicacion" element={<CommunicationTemplatesPage />} />
              </Route>

              <Route path="/estados" element={<StatusExplanationPage />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
