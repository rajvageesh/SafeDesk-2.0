import { Router, Request, Response } from 'express';
import { getSakhiChatResponse } from '../services/ai.service.js';

const router = Router();

router.post('/chat', async (req: Request, res: Response): Promise<void> => {
    try {
        const { message } = req.body;
        
        if (!message) {
            res.status(400).json({ error: "Message is required" });
            return;
        }

        const reply = await getSakhiChatResponse(message);

        res.json({ reply });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Something went wrong" });
    }
});

export default router;
