"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function filterProducts(products, userProfile) {
    const maxBudget = userProfile.budget_max || Infinity; //למקרה שהמשתמשת אולי לא הגדירה תקציב, הקוד משתמש באינסוף, זה פותר מקרה קצה ומונע מהקוד ליפול
    const avoidColors = new Set(userProfile.avoid_colors || []);
    return products.filter(product => {
        if (product.price > maxBudget)
            return false;
        const productColors = product.colors || []; //למקרה קצה, אם אין למוצר שדה צבעים
        const isAllAvoidColors = productColors.every((color) => avoidColors.has(color));
        if (isAllAvoidColors && productColors.length > 0)
            return false;
        return true;
    });
}
module.exports = { filterProducts };
