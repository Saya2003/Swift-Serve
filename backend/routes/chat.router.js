// backend/routes/chat.router.js

const express = require('express');
const supabase = require('../supabaseClient');
const OpenAI = require('openai');
const router = express.Router();

// Initialize OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// -------------------------------------------------------------------
// --- Helper: Search Knowledge Base ----------------------------------
// -------------------------------------------------------------------
async function searchKnowledgeBase(query) {
    try {
        const { data, error } = await supabase
            .from('knowledge_base')
            .select('*');

        if (error) throw error;

        // Simple keyword matching (you can enhance this with vector search later)
        const lowerQuery = query.toLowerCase();
        const matches = data.filter(item => {
            const questionMatch = item.question.toLowerCase().includes(lowerQuery);
            const keywordMatch = item.keywords?.some(keyword => 
                lowerQuery.includes(keyword.toLowerCase())
            );
            return questionMatch || keywordMatch;
        });

        return matches.length > 0 ? matches[0] : null;
    } catch (error) {
        console.error('Knowledge base search error:', error);
        return null;
    }
}

// -------------------------------------------------------------------
// --- Helper: Save Chat Message --------------------------------------
// -------------------------------------------------------------------
async function saveChatMessage(sessionId, message, sender, metadata = null) {
    try {
        const { data, error } = await supabase
            .from('chat_messages')
            .insert({
                session_id: sessionId,
                message: message,
                sender: sender,
                metadata: metadata
            })
            .select()
            .single();

        if (error) throw error;
        return data;
    } catch (error) {
        console.error('Error saving chat message:', error);
        return null;
    }
}

// -------------------------------------------------------------------
// --- Helper: Get AI Response ----------------------------------------
// -------------------------------------------------------------------
async function getAIResponse(userMessage, conversationHistory = []) {
    try {
        const systemPrompt = `You are a helpful IT support chatbot for SwiftServe AI, a smart ticketing platform. 
Your role is to:
1. Answer common IT support questions
2. Help users with the ticketing system
3. Provide clear, concise, and friendly responses
4. If you can't help, suggest creating a support ticket

Keep responses under 150 words. Be professional but friendly.`;

        const messages = [
            { role: 'system', content: systemPrompt },
            ...conversationHistory,
            { role: 'user', content: userMessage }
        ];

        const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: messages,
            max_tokens: 200,
            temperature: 0.7,
        });

        return completion.choices[0].message.content;
    } catch (error) {
        console.error('OpenAI API error:', error);
        throw error;
    }
}

// -------------------------------------------------------------------
// --- POST: Send Chat Message ----------------------------------------
// -------------------------------------------------------------------
router.post('/message', async (req, res) => {
    try {
        const { message, sessionId } = req.body;

        if (!message || !sessionId) {
            return res.status(400).json({ 
                error: 'Message and sessionId are required' 
            });
        }

        // Save user message
        await saveChatMessage(sessionId, message, 'user');

        // Check knowledge base first
        const kbMatch = await searchKnowledgeBase(message);
        
        let botResponse;
        let responseMetadata = {};

        if (kbMatch) {
            // Found in knowledge base
            botResponse = kbMatch.answer;
            responseMetadata = {
                source: 'knowledge_base',
                confidence: 'high',
                kb_id: kbMatch.id
            };
        } else {
            // Use AI for response
            try {
                // Get recent conversation history
                const { data: history } = await supabase
                    .from('chat_messages')
                    .select('message, sender')
                    .eq('session_id', sessionId)
                    .order('created_at', { ascending: false })
                    .limit(6); // Last 3 exchanges

                const conversationHistory = history
                    ?.reverse()
                    .map(msg => ({
                        role: msg.sender === 'user' ? 'user' : 'assistant',
                        content: msg.message
                    })) || [];

                botResponse = await getAIResponse(message, conversationHistory);
                responseMetadata = {
                    source: 'openai',
                    confidence: 'medium'
                };
            } catch (aiError) {
                // Fallback response if AI fails
                botResponse = "I'm having trouble processing your request right now. Would you like to create a support ticket so our team can help you directly?";
                responseMetadata = {
                    source: 'fallback',
                    error: aiError.message
                };
            }
        }

        // Save bot response
        await saveChatMessage(sessionId, botResponse, 'bot', responseMetadata);

        res.json({
            response: botResponse,
            metadata: responseMetadata,
            suggestions: getSuggestions(message, kbMatch)
        });

    } catch (error) {
        console.error('Chat message error:', error);
        res.status(500).json({ 
            error: 'Failed to process message',
            message: error.message 
        });
    }
});

// -------------------------------------------------------------------
// --- GET: Chat History ----------------------------------------------
// -------------------------------------------------------------------
router.get('/history/:sessionId', async (req, res) => {
    try {
        const { sessionId } = req.params;

        const { data, error } = await supabase
            .from('chat_messages')
            .select('*')
            .eq('session_id', sessionId)
            .order('created_at', { ascending: true });

        if (error) throw error;

        res.json(data);

    } catch (error) {
        console.error('Error fetching chat history:', error);
        res.status(500).json({ error: 'Failed to fetch chat history' });
    }
});

// -------------------------------------------------------------------
// --- POST: Create Ticket from Chat ----------------------------------
// -------------------------------------------------------------------
router.post('/create-ticket', async (req, res) => {
    try {
        const { sessionId, title, description, priority, reported_by } = req.body;

        // Get chat history for context
        const { data: chatHistory } = await supabase
            .from('chat_messages')
            .select('message, sender')
            .eq('session_id', sessionId)
            .order('created_at', { ascending: true });

        // Create ticket with chat context
        const fullDescription = description + '\n\n--- Chat History ---\n' +
            chatHistory?.map(msg => `${msg.sender}: ${msg.message}`).join('\n');

        const newTicket = {
            title: title || 'Support request from chat',
            description: fullDescription,
            category: 'Chat Support',
            priority: priority || 'Medium',
            reported_by: reported_by || 'Chat User',
            status: 'open',
            created_at: new Date().toISOString()
        };

        const { data, error } = await supabase
            .from('tickets')
            .insert(newTicket)
            .select()
            .single();

        if (error) throw error;

        res.status(201).json({
            message: 'Ticket created successfully from chat',
            ticket: data
        });

    } catch (error) {
        console.error('Error creating ticket from chat:', error);
        res.status(500).json({ error: 'Failed to create ticket' });
    }
});

// -------------------------------------------------------------------
// --- Helper: Get Smart Suggestions ----------------------------------
// -------------------------------------------------------------------
function getSuggestions(userMessage, kbMatch) {
    const suggestions = [];

    // If we found a KB match, suggest related actions
    if (kbMatch) {
        if (kbMatch.category === 'Tickets') {
            suggestions.push('Create a new ticket');
        }
        if (kbMatch.category === 'Account') {
            suggestions.push('Contact support team');
        }
    }

    // Check if user seems frustrated or needs help
    const frustratedKeywords = ['not working', 'broken', 'issue', 'problem', 'help', 'urgent'];
    if (frustratedKeywords.some(keyword => userMessage.toLowerCase().includes(keyword))) {
        suggestions.push('Create a support ticket');
    }

    return suggestions;
}

module.exports = router;