import express, { Request, Response } from 'express';
import { getFallbackRecommendations } from './services/fallbackService.js';
import { getAIRecommendations } from './services/aiService.js';

const app = express();
const PORT = 3000;

app.use(express.json());

const productsMock = require('./data/products.json');
app.post('/api/recommendations', async (req: Request, res: Response) => {    
    try {
        const userProfile = req.body; 
        const fallbackResults = getFallbackRecommendations(productsMock, userProfile);

        let finalRecommendations = await getAIRecommendations(fallbackResults, userProfile);

        if (!finalRecommendations || finalRecommendations.length === 0) {
            console.log("משתמשים בהמלצות ה-Fallback (ה-AI לא זמין או החזיר תשובה ריקה)");
            finalRecommendations = fallbackResults;
        }

        res.status(200).json({
            success: true,
            data: finalRecommendations
        });

    } catch (error) {
        console.error("שגיאה כללית בשרת:", (error as Error).message);
        res.status(500).json({
            success: false,
            message: "התרחשה שגיאה פנימית בשרת"
        });
    }
});

// 5. הדלקת השרת והאזנה לבקשות
app.listen(PORT, () => {
    console.log(` השרת רץ בהצלחה בכתובת: http://localhost:${PORT}`);
});