export interface UserProfile {
  style_preferences: never[];
  userId: string;
  age: number;
  style_preference: string[];
  favorite_colors: string[];
  avoid_colors: string[];
  occasion: string;
  budget_max: number;
}

export interface Product {
   product_id: string;
   name: string;
   category: string;
   colors: string[];
   style_tags: string[];
   occasions: string[];
   price: number;
   description: string
}

export interface ScoredProduct extends Product {
    score: number;
}

