// backend/services/scheduler.js

const cron = require('node-cron');
const predictionEngine = require('./predictionEngine');

class Scheduler {
    start() {
        console.log('📅 Starting prediction scheduler...');

        // Run predictive analysis every 6 hours
        cron.schedule('0 */6 * * *', async () => {
            console.log('⏰ Running scheduled predictive analysis...');
            try {
                await predictionEngine.runPredictiveAnalysis();
                console.log('✅ Scheduled analysis completed');
            } catch (error) {
                console.error('❌ Scheduled analysis failed:', error);
            }
        });

        // Run immediate analysis on startup (after 10 seconds)
        setTimeout(async () => {
            console.log('🚀 Running initial predictive analysis...');
            await predictionEngine.runPredictiveAnalysis();
        }, 10000);

        console.log('✅ Scheduler started - Analysis runs every 6 hours');
    }
}

module.exports = new Scheduler();