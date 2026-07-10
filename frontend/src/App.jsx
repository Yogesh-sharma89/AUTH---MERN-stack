import React, { useCallback, useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import Dashboard from './pages/Dashboard'
import ResetPassword from './pages/ResetPassword'
import FloatingShape from './components/FloatingShape'
import ForgotPassword from './pages/ForgotPassword'
import VerifyEmail from './pages/VerifyEmail'
import NotFoundPage from './pages/NotFound'
import { toast, Toaster } from "sonner";
import useAuthStore from './store/authStore.js'
import { Loader } from 'lucide-react'

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!user?.isVerified) {
    return <Navigate to="/signup" replace />;
  }

  return children;
};

const RedirectAuthUser = ({ children }) => {
  const { isAuthenticated, user, isCheckingAuth } = useAuthStore();

  if (isAuthenticated && user?.isVerified) {
    return <Navigate to={'/dashboard'} replace />
  }

  return children
}

const App = () => {

  const { user, isAuthenticated, isCheckingAuth, checkAuth } = useAuthStore();


  useEffect(() => {
    checkAuth()
  }, [checkAuth])

    if (isCheckingAuth) {
    return <div className='min-h-screen scrollbar-none overflow-x-hidden bg-linear-to-br flex w-full items-center justify-center from-gray-900 via-green-900 to-emerald-900 relative'>
     <Loader className='size-10 animate-spin text-white'/>
    </div>
  }



  return (
    <div className='min-h-screen scrollbar-none overflow-x-hidden bg-linear-to-br flex w-full items-center justify-center from-gray-900 via-green-900 to-emerald-900 relative'>
      <FloatingShape
        color="bg-green-600"
        size={"size-64"}
        top={"-5%"}
        left={"10%"}
        delay={0}
      />
      <FloatingShape
        color="bg-emerald-600"
        size={"size-48"}
        top={"70%"}
        left={"80%"}
        delay={5}
      />
      <FloatingShape
        color="bg-lime-500"
        size={"size-32"}
        top={"40%"}
        left={"-10%"}
        delay={2}
      />

      <Toaster
        position="top-right"
        richColors
        closeButton
        duration={3000}
      />


      <Routes>
        <Route path='/' element={
          isAuthenticated ? <Navigate to={'/dashboard'} replace/> :
            <Navigate to={'/login'} replace/>
        } />
        <Route path='/login' element={
          <RedirectAuthUser>
            <LoginPage />
          </RedirectAuthUser>
        } />
        <Route path='/signup' element={
          <RedirectAuthUser>
            <SignupPage />
          </RedirectAuthUser>
        } />
        <Route path='/dashboard' element={
           <ProtectedRoute>
             <Dashboard/>
           </ProtectedRoute>
        } />
        <Route path='/forgot-password' element={
          <RedirectAuthUser>
            <ForgotPassword/>
          </RedirectAuthUser>
        } />
        <Route path='/forgot-password/:token' element={<ResetPassword />} />
        <Route path='/verify-email' element={
          <RedirectAuthUser>
            <VerifyEmail />
          </RedirectAuthUser>
        } />
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default App
