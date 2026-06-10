export interface UserProfile {
  age: number;
  gender: 'male' | 'female' | 'other';
  weight: number; // in kg
  height: number; // in cm
  fitnessGoal: 'weight_loss' | 'muscle_gain' | 'maintain' | 'clean_eating';
  diabetes: boolean;
  hypertension: boolean;
  allergies: string[]; // e.g., ['Peanuts', 'Gluten', 'Lactose', 'Soy']
  dietaryPreferences: string[]; // e.g., ['Vegan', 'Vegetarian', 'Keto', 'Halal', 'Kosher']
  language: 'en' | 'hi' | 'ta'; // English, Hindi, Tamil support
}

export interface IngredientAnalysis {
  name: string;
  category: 'safe' | 'warning' | 'danger';
  description: string;
  isAdditive: boolean;
  isPreservative: boolean;
  isColor: boolean;
  purpose: string;
}

export interface FoodScanResult {
  id: string;
  productName: string;
  brand?: string;
  barcode?: string;
  scanDate: string;
  image?: string;
  safetyScore: number; // 0 - 100
  nutritionScore: number; // 0 - 100
  compatibilityScore: number; // 0 - 100 (based on UserProfile)
  allergensDetected: string[];
  dietaryBadges: string[]; // e.g. 'Vegan Approved', 'Gluten-Free'
  nutrients: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    sugar: number;
    sodium: number;
    fiber?: number;
  };
  ingredients: IngredientAnalysis[];
  risksExplained: string[];
  warnings: string[];
  sustainabilityScore: number; // 0 - 100
  carbonFootprint: string; // e.g., "1.2kg CO2e"
  alternatives: {
    name: string;
    description: string;
    safetyScore: number;
    nutritionScore: number;
  }[];
  fssaiCompliant?: {
    compliant: boolean;
    licenseFound: boolean;
    details: string;
  };
}

export interface FamilyProfile {
  id: string;
  name: string;
  relation: 'partner' | 'child' | 'parent' | 'other';
  allergies: string[];
  dietaryPreferences: string[];
  scanHistoryCount: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
}

export interface RecallAlert {
  id: string;
  productName: string;
  brand: string;
  reason: string;
  date: string;
  severity: 'high' | 'medium' | 'low';
}

export interface WeeklyTrend {
  day: string;
  safetyScore: number;
  nutritionScore: number;
  scansCount: number;
}

export interface CommunityReview {
  id: string;
  productName: string;
  userEmail: string;
  rating: number;
  comment: string;
  date: string;
}
