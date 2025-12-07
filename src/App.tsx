import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Chatbot from './components/Chatbot';
import YouTubeTracker from './pages/YouTubeTracker';
import NewsTracker from './pages/NewsTracker';
import LinkedInTracker from './pages/LinkedInTracker';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/youtube" replace />} />
          <Route path="/youtube" element={<YouTubeTracker />} />
          <Route path="/news" element={<NewsTracker />} />
          <Route path="/linkedin" element={<LinkedInTracker />} />
        </Routes>
      </Layout>
      <Chatbot />
    </BrowserRouter>
  );
}
