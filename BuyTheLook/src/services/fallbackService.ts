import { UserProfile, Product, ScoredProduct } from '../types';

export function getFallbackRecommendations(filteredProducts: Product[], userProfile: UserProfile) {

    const favoriteColors = new Set(userProfile.favorite_colors || []);
    const stylePreferences = new Set<string>(userProfile.style_preferences || []);    const userOccasion = userProfile.occasion || "";

    // 1. מעבר על המוצרים וחישוב הניקוד
    const scoredProducts: ScoredProduct[] = filteredProducts.map(product => {              
        let currentScore = 0;
        const productOccasions = product.occasions || [];
        if (productOccasions.includes(userOccasion)) {
            currentScore += 5;
        }

        const productStyles = product.style_tags || [];
        productStyles.forEach(tag => {
            if (stylePreferences.has(tag)) {
                currentScore += 3;
            }
        });

        const productColors = product.colors || [];
        productColors.forEach(color => {
            if (favoriteColors.has(color)) {
                currentScore += 2;
            }
        });

        return {
            ...product,
            score: currentScore
        };
    });
    scoredProducts.sort((itemA, itemB) => itemB.score - itemA.score);

    const topFive = scoredProducts.slice(0, 5).map(item => {

        const { score, ...cleanProduct } = item; 
        
        return {
            ...cleanProduct,
            explanation: "מומלץ על סמך העדפות הסגנון והתקציב שלך."
        };
    });

    return topFive;
}
