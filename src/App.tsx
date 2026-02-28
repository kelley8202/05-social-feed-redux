import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './shared/components/Layout';
import { NewsFeed } from './features/feed/NewsFeed';
import { MarketplaceWidget } from './features/marketplace/MarketplaceWidget';
import { ThemeSelector } from './features/theme/ThemeSelector';
import { SuggestedFriends } from './shared/components/SuggestedFriends';
import { CreatePost } from './features/feed/components/CreatePost';
import { StoryBar } from './features/feed/components/StoryBar';
import { useAppSelector } from './app/hooks';
import { Login } from './features/auth/Login';
import { Profile } from './features/auth/Profile';
import { ChatWidget } from './features/chat/ChatWidget';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

function FeedLayout() {
  return (
    <Layout>
      <div className="flex flex-col lg:flex-row gap-6 relative items-start">
        {/* Left/Main Column - Feed Area */}
        <div className="flex-1 w-full max-w-2xl mx-auto lg:mx-0">
          <StoryBar />
          <CreatePost />
          <NewsFeed />
        </div>

        {/* Right Column - Widgets Area */}
        <aside className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-6 sticky top-24">
          <ThemeSelector />
          <SuggestedFriends />
          <MarketplaceWidget />

          <div className="px-4 text-xs text-slate-500 flex flex-wrap gap-x-4 gap-y-2 mt-2">
            <a href="#" className="hover:text-slate-300">Privacy</a>
            <a href="#" className="hover:text-slate-300">Terms</a>
            <a href="#" className="hover:text-slate-300">Advertising</a>
            <a href="#" className="hover:text-slate-300">Cookies</a>
            <span>© 2026 SocialFeed</span>
          </div>
        </aside>
      </div>
    </Layout>
  );
}

function App() {
  const currentTheme = useAppSelector(state => state.theme.color);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
  }, [currentTheme]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <FeedLayout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ChatWidget />
    </BrowserRouter>
  );
}

export default App;
