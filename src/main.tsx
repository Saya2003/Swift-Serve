import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css'

import Index from './pages/Index';
import TicketsPage from './pages/Tickets';
import TicketDetailPage from './pages/TicketDetail';
import { ChatPage } from './pages/ChatPage';
import PredictionsDashboard from './pages/PredictionsDashboard'; // ✅ CORRECT IMPORT

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/tickets" element={<TicketsPage />} />
        <Route path="/tickets/:id" element={<TicketDetailPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/predictions" element={<PredictionsDashboard />} /> {/* ✅ ADD THIS */}
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)