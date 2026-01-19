import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Dashboard } from '@/pages/Dashboard';
import { SessionSetup } from '@/pages/SessionSetup';
import { ActiveSession } from '@/pages/ActiveSession';

import { PostSession } from '@/pages/PostSession';
import { History } from '@/pages/History';

// Placeholders
const Settings = () => <div className="p-10">Settings Page (Coming Soon)</div>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/session/setup" element={<SessionSetup />} />
          <Route path="/history" element={<History />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* Active session takes over full screen, maybe no layout? 
            Or use layout but hide sidebar? 
            For now, let's keep it separate for immersion.
        */}
        <Route path="/session/active" element={<ActiveSession />} />
        <Route path="/session/post" element={<PostSession />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
