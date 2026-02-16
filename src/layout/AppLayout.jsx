import { Outlet } from 'react-router-dom';
import TopNav from '../components/navigation/TopNav';
import FloatingChatbot from '../components/chat/FloatingChatbot';
import { useFeatureFlags } from '../hooks/useFeatureFlags';
import Footer from '../components/navigation/Footer';

const AppLayout = () => {
  const { proEnabled, flags } = useFeatureFlags();

  return (
    <div className="relative min-h-screen overflow-hidden bg-mesh-radial">
      <div className="pointer-events-none absolute inset-0 bg-panel/80" />

      <TopNav />

      <main className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-10 lg:px-8">
        <Outlet context={{ proEnabled, flags }} />
        <Footer />
      </main>

      <FloatingChatbot proEnabled={proEnabled} />
    </div>
  );
};

export default AppLayout;
