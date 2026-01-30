import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ChatWidget from './components/Chatbot/ChatWidget';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import NewsPage from './pages/NewsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import ActivitiesPage from './pages/ActivitiesPage';
import ContactPage from './pages/ContactPage';

const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <h1 className="text-2xl font-bold text-gray-400">Trang {title} đang được xây dựng</h1>
  </div>
);

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/gioi-thieu" element={<AboutPage />} />
            <Route path="/tin-tuc" element={<NewsPage />} />
            <Route path="/tin-tuc/:id" element={<PlaceholderPage title="Chi tiết tin tức" />} />
            <Route path="/tuyen-sinh" element={<AdmissionsPage />} />
            <Route path="/hoat-dong" element={<ActivitiesPage />} />
            <Route path="/lien-he" element={<ContactPage />} />
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
        
        {/* AI Chatbot Widget */}
        <ChatWidget />
      </div>
    </Router>
  );
}

export default App;