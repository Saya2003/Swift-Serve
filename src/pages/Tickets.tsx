// src/pages/Tickets.tsx

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { TicketCard } from '@/components/ui/TicketCard';
import { Input } from "@/components/ui/input";
import CreateTicketDialog from '@/components/CreateTicketDialog';
import { AlertCircle, Loader2, Search } from 'lucide-react';

interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in-progress' | 'closed';
  created_at: string;
  priority: 'High' | 'Medium' | 'Low';
  category: string;
  reported_by: string;
}

const TicketsPage: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTickets = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/tickets');
      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      console.log('Fetched data:', data);
      console.log('Data type:', Array.isArray(data));
      setTickets(data);
    } catch (e) {
      if (e instanceof Error) {
          setError(`Failed to fetch tickets: ${e.message}`);
      } else {
          setError("An unknown error occurred.");
      }
      console.error("Error fetching tickets:", e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const filteredTickets = useMemo(() => {
    if (!searchTerm) return tickets;
    
    const lowerSearchTerm = searchTerm.toLowerCase();
    
    return tickets.filter(ticket => {
      // Safely check each field, handling null/undefined
      const titleMatch = ticket.title?.toLowerCase().includes(lowerSearchTerm);
      const descMatch = ticket.description?.toLowerCase().includes(lowerSearchTerm);
      const idMatch = ticket.id?.toString().toLowerCase().includes(lowerSearchTerm);
      const reporterMatch = ticket.reported_by?.toLowerCase().includes(lowerSearchTerm);
      const categoryMatch = ticket.category?.toLowerCase().includes(lowerSearchTerm);
      
      return titleMatch || descMatch || idMatch || reporterMatch || categoryMatch;
    });
  }, [tickets, searchTerm]);

  return (
    <div className="min-h-screen bg-muted/30 pt-24">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Smart Ticket Dashboard</h1>
            <p className="text-lg text-muted-foreground">Search, create, and manage all active tickets.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search tickets..." 
                className="pl-10 w-64" 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
              />
            </div>
            <CreateTicketDialog onTicketCreated={fetchTickets} />
          </div>
        </div>

        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-accent" />
            <p className="ml-4 text-lg text-muted-foreground">Loading Tickets...</p>
          </div>
        )}

        {error && (
          <div className="bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-lg flex items-center">
            <AlertCircle className="w-6 h-6 mr-3" />
            <p>{error}</p>
          </div>
        )}

        {!isLoading && !error && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTickets.map((ticket) => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))}
            {filteredTickets.length === 0 && (
              <p className="col-span-full text-center text-muted-foreground py-10">
                {searchTerm ? "No tickets match your search." : "No active tickets found."}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketsPage;