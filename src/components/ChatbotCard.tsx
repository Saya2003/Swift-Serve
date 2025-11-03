// src/components/ChatbotCard.tsx

import React from "react";
import { useNavigate } from "react-router-dom"; // Use React Router for navigation
import { Card, CardHeader, CardTitle } from "@/components/ui/card"; // Import your card components
import { cn } from "@/lib/utils";

interface ChatbotCardProps {
  title: string;
  icon: React.ReactNode; // For a visual icon or image
}

export const ChatbotCard: React.FC<ChatbotCardProps> = ({ title, icon }) => {
  const navigate = useNavigate();

  // Logic: Navigate to the chat page when the card is clicked
  const handleCardClick = () => {
    // ⚠️ Replace '/chat' with your actual chat interface route if it's different
    navigate('/chat'); 
  };

  return (
    <Card 
      onClick={handleCardClick}
      className={cn(
        "cursor-pointer transition-shadow duration-220 ease-in-out",
        "hover:shadow-lg hover:border-primary", // Adds hover feedback
        "flex flex-col items-center justify-center p-6 text-center"
      )}
    >
      <CardHeader className="flex items-center space-y-4 p-0">
        <div className="text-4xl text-primary">{icon}</div> {/* Display the Icon/Image */}
        <CardTitle className="text-xl font-bold">{title}</CardTitle>
      </CardHeader>
      {/* You can add CardContent or CardDescription here if needed */}
    </Card>
  );
};