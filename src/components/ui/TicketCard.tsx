// src/components/TicketCard.tsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in-progress' | 'closed';
  created_at: string;
  priority: 'High' | 'Medium' | 'Low';
  reported_by: string;
}

interface TicketCardProps {
  ticket: Ticket;
}

export const TicketCard: React.FC<TicketCardProps> = ({ ticket }) => {
  const navigate = useNavigate();

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault(); 
    if (ticket) {
        navigate(`/tickets/${ticket.id}`); 
    }
  };
  
  const getStatusColor = (status: Ticket['status']) => {
    switch (status) {
      case 'open':
        return 'text-green-600 bg-green-100 border-green-300';
      case 'in-progress':
        return 'text-yellow-600 bg-yellow-100 border-yellow-300';
      case 'closed':
        return 'text-gray-600 bg-gray-100 border-gray-300';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <Card 
      onClick={handleCardClick}
      className={cn(
        "cursor-pointer transition-all duration-200 ease-in-out",
        "hover:shadow-lg hover:border-primary border-l-4",
        ticket.priority === 'High' ? 'border-l-red-500' : 'border-l-gray-300'
      )}
    >
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle className="text-xl line-clamp-1 capitalize">{ticket.title}</CardTitle>
            <span className={cn("px-2 py-1 text-xs font-semibold rounded-full border capitalize", getStatusColor(ticket.status))}>
                {ticket.status}
            </span>
        </div>
        <CardDescription>
          ID: {String(ticket.id).slice(0, 8)}... | Priority: **{ticket.priority}**
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-2">
        <p className="text-sm text-gray-700 line-clamp-2">{ticket.description}</p>
        <div className="mt-4 text-xs text-muted-foreground">
            Created: {new Date(ticket.created_at).toLocaleDateString()}
        </div>
      </CardContent>
    </Card>
  );
};