import { UserProfile, Product } from '../types';

function filterProducts(products: Product[], userProfile: UserProfile): Product[] {
    const maxBudget = userProfile.budget_max || Infinity; //למקרה שהמשתמשת אולי לא הגדירה תקציב, הקוד משתמש באינסוף, זה פותר מקרה קצה ומונע מהקוד ליפול
    const avoidColors = new Set<string>(userProfile.avoid_colors || []);
    return products.filter(product => {
       
        if (product.price > maxBudget) 
            return false;

        const productColors = product.colors || []; //למקרה קצה, אם אין למוצר שדה צבעים
        const isAllAvoidColors = productColors.every((color: string) => avoidColors.has(color));        if (isAllAvoidColors && productColors.length > 0) return false;

        return true;
    });
}

module.exports = { filterProducts };