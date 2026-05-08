import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import BuyerFeed from './components/BuyerFeed';
import SellerStudio from './components/SellerStudio';
import AIProcessor from './components/AIProcessor';
import CampaignReview from './components/CampaignReview';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Buyer Routes */}
          <Route path="/" element={<BuyerFeed />} />
          
          {/* Seller Routes */}
          <Route path="/seller" element={<SellerStudio />} />
          <Route path="/seller/processing" element={<AIProcessor />} />
          <Route path="/seller/review" element={<CampaignReview />} />
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}
