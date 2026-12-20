import { MotionConfig } from "framer-motion";
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ProtectedRoute from '@/components/ProtectedRoute';
import GoogleLogin from '@/components/GoogleLogin';
import ScrollToTop from './components/ScrollToTop';
import Home from '@/pages/Home';
import Radar from '@/pages/Radar';
import ProjectDetail from '@/pages/ProjectDetail';
import Ideas from '@/pages/Ideas';
import Principios from '@/pages/Principios';
import CreateProject from '@/pages/CreateProject';
import Profile from '@/pages/Profile';
import PublicProfile from '@/pages/PublicProfile';
import AreaTrabajo from '@/pages/AreaTrabajo';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import AuthCallback from '@/pages/AuthCallback';
import Privacidad from '@/pages/Privacidad';
import Admin from '@/pages/Admin';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/radar" element={<Radar />} />
      <Route path="/proyectos/:id" element={<ProjectDetail />} />
      <Route path="/ideas" element={<Ideas />} />
      <Route path="/principios" element={<Principios />} />
      <Route path="/usuarios/:userId" element={<PublicProfile />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route path="/privacidad" element={<Privacidad />} />
      <Route element={<ProtectedRoute unauthenticatedElement={<GoogleLogin />} />}>
        <Route path="/area" element={<AreaTrabajo />} />
        <Route path="/crear" element={<CreateProject />} />
        <Route path="/perfil" element={<Profile />} />
        <Route path="/admin" element={<Admin />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router>
            <ScrollToTop />
            <AuthenticatedApp />
          </Router>
          <Toaster />
        </QueryClientProvider>
      </AuthProvider>
    </MotionConfig>
  )
}

export default App
