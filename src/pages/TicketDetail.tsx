// src/pages/TicketDetail.tsx

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { AlertCircle, ArrowLeft, Loader2, Trash2, Play, Pause } from 'lucide-react';
import { cn } from '@/lib/utils';

// Re-using the Ticket interface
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

const TicketDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const fetchTicket = useCallback(async () => {
    try {
      const response = await fetch(`/api/tickets/${id}`);
      if (!response.ok) {
        if (response.status === 404) throw new Error('Ticket not found.');
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setTicket(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchTicket();
  }, [fetchTicket]);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/tickets/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        throw new Error('Failed to delete the ticket.');
      }
      // On successful deletion, navigate back to the tickets list
      navigate('/tickets');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
      setIsDeleting(false);
    }
  };

  const handleStatusUpdate = async (newStatus: Ticket['status']) => {
    setIsUpdatingStatus(true);
    try {
      const response = await fetch(`/api/tickets/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!response.ok) {
        throw new Error('Failed to update status.');
      }
      const { ticket: updatedTicket } = await response.json();
      setTicket(updatedTicket); // Update local state with the returned ticket
    } catch (e) {
      // Display a more specific error if possible, but for now, a general one
      setError(e instanceof Error ? e.message : 'An unknown error occurred during status update.');
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const getStatusColor = (status: Ticket['status']) => {
    switch (status) {
      case 'open': return 'text-green-600 bg-green-100 border-green-300';
      case 'in-progress': return 'text-yellow-600 bg-yellow-100 border-yellow-300';
      case 'closed': return 'text-gray-600 bg-gray-100 border-gray-300';
      default: return 'text-gray-500';
    }
  };

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="w-12 h-12 animate-spin text-accent" /></div>;
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center h-screen">
        <AlertCircle className="w-12 h-12 text-destructive mb-4" />
        <p className="text-xl text-destructive">{error}</p>
        <Button variant="link" onClick={() => navigate('/tickets')} className="mt-4">Go back to tickets</Button>
      </div>
    );
  }

  if (!ticket) return null;

  return (
    <div className="min-h-screen bg-muted/30 pt-24">
      <div className="container mx-auto px-6 py-8">
        <Button variant="ghost" onClick={() => navigate('/tickets')} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to All Tickets
        </Button>
        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-3xl mb-2">{ticket.title}</CardTitle>
                <CardDescription>
                  Reported by: {ticket.reported_by} on {new Date(ticket.created_at).toLocaleString()}
                </CardDescription>
              </div>
              <div className="flex items-center gap-4">
                <Badge className={cn("text-base capitalize", getStatusColor(ticket.status))}>{ticket.status}</Badge>
                <Badge variant={ticket.priority === 'High' ? 'destructive' : 'secondary'} className="text-base">{ticket.priority} Priority</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-base leading-relaxed whitespace-pre-wrap">{ticket.description}</p>
            <div className="mt-8 pt-6 border-t flex justify-end gap-2">
              {ticket.status === 'open' && (
                <Button onClick={() => handleStatusUpdate('in-progress')} disabled={isUpdatingStatus}>
                  {isUpdatingStatus ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
                  Start Progress
                </Button>
              )}
              {ticket.status === 'in-progress' && (
                <Button variant="secondary" onClick={() => handleStatusUpdate('open')} disabled={isUpdatingStatus}>
                  {isUpdatingStatus ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Pause className="mr-2 h-4 w-4" />}
                  Pause (Move to Open)
                </Button>
              )}


              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4" /> Delete Ticket
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete the ticket.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete} disabled={isDeleting}>
                      {isDeleting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null} Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TicketDetailPage;