import {Router, Request, Response} from 'express';
import sequelize from '../config/database';
import {DummyData} from "../models/DummyData";

const router = Router();

// Health check route
router.get('/health', (req: Request, res: Response) => {
    res.json({status: 'ok', message: 'Server is running'});
});

// Database health check
router.get('/db-health', async (req: Request, res: Response) => {
    try {
        await sequelize.authenticate();
        res.json({
            status: 'ok',
            message: 'Database connection successful',
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Database health check failed:', error);
        res.status(500).json({
            status: 'error',
            message: 'Database connection failed'
        });
    }
});

// Example User routes
// Get all users
router.get('/dummy', async (req: Request, res: Response) => {
    try {
        const dummys = await DummyData.findAll();
        res.json(dummys);
    } catch (error) {
        console.error('Error fetching dummy data:', error);
        res.status(500).json({error: 'Failed to fetch dummy data'});
    }
});

export default router;
