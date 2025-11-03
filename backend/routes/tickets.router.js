// backend/routes/tickets.router.js

const express = require('express');
const supabase = require('../supabaseClient');
const router = express.Router();

// -------------------------------------------------------------------
// --- 1. CREATE (POST): Submit a New Ticket -------------------------
// -------------------------------------------------------------------
router.post('/', async (req, res) => {
    const { title, description, category, priority, reported_by } = req.body;

    try {
        const newTicket = {
            title,
            description,
            category: category || 'Uncategorized',
            priority: priority || 'Medium',
            reported_by,
            status: 'open',
            created_at: new Date().toISOString()
        };

        const { data, error } = await supabase
            .from('tickets')
            .insert(newTicket)
            .select()
            .single();

        if (error) {
            console.error('Supabase Insert Error:', error);
            return res.status(400).json({ 
                error: 'Failed to create ticket', 
                message: error.message 
            });
        }

        res.status(201).json({ 
            message: 'Ticket successfully created.', 
            ticket: data 
        });

    } catch (error) {
        console.error('Server Error during ticket creation:', error.message);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// -------------------------------------------------------------------
// --- 2. READ (GET): Fetch All Active Tickets -----------------------
// -------------------------------------------------------------------
router.get('/', async (req, res) => {
    try {
        // Fetch all tickets except closed ones
        const { data, error } = await supabase
            .from('tickets') 
            .select('*')
            .neq('status', 'closed') // Show open AND in-progress
            .order('created_at', { ascending: false }); // Newest first

        if (error) throw error;

        res.status(200).json(data);
    } catch (error) {
        console.error('Error fetching tickets:', error.message);
        res.status(500).json({ error: 'Failed to retrieve tickets' });
    }
});

// -------------------------------------------------------------------
// --- 5. READ (GET): Fetch Single Ticket by ID ----------------------
// -------------------------------------------------------------------
router.get('/:id', async (req, res) => {
    const ticketId = req.params.id;
    
    try {
        const { data, error } = await supabase
            .from('tickets') 
            .select('*')
            .eq('id', ticketId) 
            .single(); 

        if (error) {
            if (error.code === 'PGRST116') {
                return res.status(404).json({ error: 'Ticket not found.' });
            }
            console.error('Supabase Fetch Error:', error);
            throw error;
        }
        
        res.status(200).json(data);

    } catch (error) {
        console.error('Server Error fetching single ticket:', error.message);
        res.status(500).json({ error: 'Failed to retrieve ticket' });
    }
});

// -------------------------------------------------------------------
// --- 3. UPDATE (PATCH): Update an Existing Ticket ------------------
// -------------------------------------------------------------------
router.patch('/:id', async (req, res) => {
    const ticketId = req.params.id;
    const updates = req.body; 

    try {
        const { data, error } = await supabase
            .from('tickets')
            .update(updates)
            .eq('id', ticketId)
            .select();

        if (error) {
            console.error('Supabase Update Error:', error);
            return res.status(400).json({ 
                error: 'Failed to update ticket', 
                message: error.message 
            });
        }
        
        if (!data || data.length === 0) {
            return res.status(404).json({ error: 'Ticket not found.' });
        }

        res.status(200).json({ 
            message: 'Ticket successfully updated.', 
            ticket: data[0] 
        });

    } catch (error) {
        console.error('Server Error during ticket update:', error.message);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// -------------------------------------------------------------------
// --- 4. DELETE: Delete a Ticket ------------------------------------
// -------------------------------------------------------------------
router.delete('/:id', async (req, res) => {
    const ticketId = req.params.id;
    
    try {
        const { error, count } = await supabase
            .from('tickets')
            .delete() 
            .eq('id', ticketId);

        if (error) {
            console.error('Supabase Delete Error:', error);
            return res.status(400).json({ 
                error: 'Failed to delete ticket', 
                message: error.message 
            });
        }
        
        if (count === 0) { 
            return res.status(404).json({ error: 'Ticket not found.' });
        }

        res.status(204).send(); 

    } catch (error) {
        console.error('Server Error during ticket deletion:', error.message);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;