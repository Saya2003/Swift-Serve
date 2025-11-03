const sendMessage = async () => {
  if (!inputMessage.trim() || isLoading) return;

  const userMessage: Message = {
    id: Date.now().toString(),
    message: inputMessage,
    sender: 'user',
    created_at: new Date().toISOString()
  };

  setMessages(prev => [...prev, userMessage]);
  setInputMessage('');
  setIsLoading(true);

  try {
    console.log('Sending message to:', '/api/chat/message'); // DEBUG
    console.log('Session ID:', sessionId); // DEBUG
    
    const response = await fetch('/api/chat/message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: inputMessage,
        sessionId: sessionId
      })
    });

    console.log('Response status:', response.status); // DEBUG
    console.log('Response ok:', response.ok); // DEBUG

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Error response:', errorText); // DEBUG
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    console.log('Response data:', data); // DEBUG

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      message: data.response,
      sender: 'bot',
      created_at: new Date().toISOString(),
      metadata: data.metadata
    };

    setMessages(prev => [...prev, botMessage]);
  } catch (error) {
    console.error('Chat error:', error); // DEBUG
    const errorMessage: Message = {
      id: (Date.now() + 1).toString(),
      message: "Network error. Could not connect to the server. Please check if the backend is running on port 3001.",
      sender: 'bot',
      created_at: new Date().toISOString()
    };
    setMessages(prev => [...prev, errorMessage]);
  } finally {
    setIsLoading(false);
  }
};
