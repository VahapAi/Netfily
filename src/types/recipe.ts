export type Category =
  | 'Kahvaltı'
  | 'Ana Yemek'
  | 'Çorba'
  | 'Salata'
  | 'Tatlı'
  | 'İçecek'
  | 'Atıştırmalık'
  | 'Vejetaryen';

export type Difficulty = 'Kolay' | 'Orta' | 'Zor';

export interface Ingredient {
  amount: string;
  unit: string;
  name: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  category: Category;
  difficulty: Difficulty;
  prepTime: number;   // dakika
  cookTime: number;   // dakika
  servings: number;
  image: string;
  ingredients: Ingredient[];
  steps: string[];
  tags: string[];
  rating: number;
  createdAt: string;
  isFavorite?: boolean;
  isCustom?: boolean;
}

export type SortOption = 'newest' | 'rating' | 'prepTime' | 'title';

export interface FilterState {
  search: string;
  category: Category | 'Tümü';
  difficulty: Difficulty | 'Tümü';
  sort: SortOption;
  favoritesOnly: boolean;
}
