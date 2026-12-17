import { useEffect, useRef } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import SignIn from './SignIn';
import Calculator from './Calculator';
import { trackEvent } from './lib/analytics';

function AppContent() {
  const { user, isLoading, signIn } = useAuth();
  const accessTrackedRef = useRef(false);

  useEffect(() => {
    if (user && !isLoading && !accessTrackedRef.current) {
      accessTrackedRef.current = true;
      trackEvent('tool_access');
    }
  }, [user, isLoading]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#1e5ba8] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <SignIn onSignIn={signIn} />;
  }

  return <Calculator />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
