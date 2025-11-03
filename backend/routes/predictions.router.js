// backend/routes/predictions.router.js

const express = require('express');
const supabase = require('../supabaseClient');
const predictionEngine = require('../services/predictionEngine');
const router = express.Router();

// GET: All Active Predictions
router.get('/', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('predictions')
            .select('*')
            .eq('status', 'active')
            .order('severity', { ascending: false })
            .order('predicted_at', { ascending: false });

        if (error) throw error;

        res.json(data);
    } catch (error) {
        console.error('Error fetching predictions:', error);
        res.status(500).json({ error: 'Failed to fetch predictions' });
    }
});

// POST: Run Manual Analysis
router.post('/analyze', async (req, res) => {
    try {
        console.log('🚀 Manual prediction analysis triggered');
        
        const result = await predictionEngine.runPredictiveAnalysis();

        res.json({
            message: 'Predictive analysis completed',
            success: result.success,
            predictions_found: result.predictions?.length || 0,
            predictions: result.predictions
        });
    } catch (error) {
        console.error('Error running analysis:', error);
        res.status(500).json({ 
            error: 'Failed to run predictive analysis',
            message: error.message 
        });
    }
});

// GET: Dashboard Statistics
router.get('/stats/dashboard', async (req, res) => {
    try {
        const { data: predictions, error: predError } = await supabase
            .from('predictions')
            .select('severity, prediction_type')
            .eq('status', 'active');

        if (predError) throw predError;

        const severityCounts = {
            high: predictions.filter(p => p.severity === 'high').length,
            medium: predictions.filter(p => p.severity === 'medium').length,
            low: predictions.filter(p => p.severity === 'low').length
        };

        const typeCounts = predictions.reduce((acc, p) => {
            acc[p.prediction_type] = (acc[p.prediction_type] || 0) + 1;
            return acc;
        }, {});

        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const { data: recentTickets, error: ticketError } = await supabase
            .from('tickets')
            .select('status, priority')
            .gte('created_at', sevenDaysAgo.toISOString());

        if (ticketError) throw ticketError;

        const ticketStats = {
            total: recentTickets.length,
            open: recentTickets.filter(t => t.status === 'open').length,
            in_progress: recentTickets.filter(t => t.status === 'in-progress').length,
            closed: recentTickets.filter(t => t.status === 'closed').length,
            high_priority: recentTickets.filter(t => t.priority === 'High').length
        };

        res.json({
            predictions: {
                total: predictions.length,
                by_severity: severityCounts,
                by_type: typeCounts
            },
            tickets_last_7_days: ticketStats,
            last_updated: new Date().toISOString()
        });
    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        res.status(500).json({ error: 'Failed to fetch statistics' });
    }
});

// PATCH: Update Prediction Status
router.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['active', 'resolved', 'dismissed'].includes(status)) {
            return res.status(400).json({ 
                error: 'Invalid status. Must be: active, resolved, or dismissed' 
            });
        }

        const updates = { status };
        if (status === 'resolved') {
            updates.resolved_at = new Date().toISOString();
        }

        const { data, error } = await supabase
            .from('predictions')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;

        res.json({
            message: 'Prediction status updated',
            prediction: data
        });
    } catch (error) {
        console.error('Error updating prediction:', error);
        res.status(500).json({ error: 'Failed to update prediction' });
    }
});

module.exports = router;