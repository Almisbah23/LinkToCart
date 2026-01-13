
export enum AppTab {
  DASHBOARD = 'dashboard',
  SHOP = 'shop',
  REFINE = 'refine',
  VISUALIZE = 'visualize',
  ARCHITECT = 'architect',
  LIVE = 'live'
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  category: string;
  createdAt: string;
}

export interface Milestone {
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

export interface ArchitectPlan {
  vision: string;
  milestones: Milestone[];
  risks: string[];
  suggestedTools: string[];
}

export interface Ingredient {
  name: string;
  quantity: string;
  category: string;
  blinkitPrice?: number;
  zeptoPrice?: number;
}

export interface RecipeData {
  dishName: string;
  ingredients: Ingredient[];
  totalBlinkit?: number;
  totalZepto?: number;
}
