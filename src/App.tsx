import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index"; // Your main page (DashboardPage)
import NotFound from "./pages/NotFound";

// New Route Imports (You must create these files)
import { ChatPage } from "./pages/ChatPage"; // AI Chatbot interface
// Assuming you have a component to display full ticket details
import { TicketDetail } from "./pages/TicketDetail"; 


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Main Dashboard Route */}
          <Route path="/" element={<Index />} /> 
          
          {/* CUSTOM ROUTES */}
          
          {/* 1. New AI Chatbot Route */}
          <Route path="/chat" element={<ChatPage />} /> 
          
          {/* 2. Smart Ticketing Detail Route (Used when clicking a TicketCard) */}
          {/* The ':id' is a URL parameter that matches the ticket's ID */}
          <Route path="/tickets/:id" element={<TicketDetail />} /> 

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
