"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const fallbackService_js_1 = require("./services/fallbackService.js");
const aiService_js_1 = require("./services/aiService.js");
const app = (0, express_1.default)();
const PORT = 3000;
app.use(express_1.default.json());
const productsMock = require('./data/products.json');
app.post('/api/recommendations', async (req, res) => {
    try {
        const userProfile = req.body;
        const fallbackResults = (0, fallbackService_js_1.getFallbackRecommendations)(productsMock, userProfile);
        let finalRecommendations = await (0, aiService_js_1.getAIRecommendations)(fallbackResults, userProfile);
        if (!finalRecommendations || finalRecommendations.length === 0) {
            console.log("משתמשים בהמלצות ה-Fallback (ה-AI לא זמין או החזיר תשובה ריקה)");
            finalRecommendations = fallbackResults;
        }
        res.status(200).json({
            success: true,
            data: finalRecommendations
        });
    }
    catch (error) {
        console.error("שגיאה כללית בשרת:", error.message);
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
