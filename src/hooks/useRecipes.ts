import { useState, useEffect, useMemo } from 'react';
import { Recipe, FilterState } from '../types/recipe';
import { sampleRecipes } from '../data/recipes';

const STORAGE_KEY = 'netfily_recipes';
const FAVORITES_KEY = 'netfily_favorites';

export function useRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : sampleRecipes;
    } catch {
      return sampleRecipes;
    }
  });

  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'Tümü',
    difficulty: 'Tümü',
    sort: 'newest',
    favoritesOnly: false,
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const addRecipe = (recipe: Omit<Recipe, 'id' | 'createdAt' | 'rating'>) => {
    const newRecipe: Recipe = {
      ...recipe,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
      rating: 0,
      isCustom: true,
    };
    setRecipes(prev => [newRecipe, ...prev]);
    return newRecipe;
  };

  const updateRecipe = (id: string, updates: Partial<Recipe>) => {
    setRecipes(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const deleteRecipe = (id: string) => {
    setRecipes(prev => prev.filter(r => r.id !== id));
    setFavorites(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const filteredRecipes = useMemo(() => {
    let result = recipes.map(r => ({ ...r, isFavorite: favorites.has(r.id) }));

    if (filters.favoritesOnly) {
      result = result.filter(r => favorites.has(r.id));
    }

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(r =>
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (filters.category !== 'Tümü') {
      result = result.filter(r => r.category === filters.category);
    }

    if (filters.difficulty !== 'Tümü') {
      result = result.filter(r => r.difficulty === filters.difficulty);
    }

    switch (filters.sort) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'prepTime':
        result.sort((a, b) => (a.prepTime + a.cookTime) - (b.prepTime + b.cookTime));
        break;
      case 'title':
        result.sort((a, b) => a.title.localeCompare(b.title, 'tr'));
        break;
      default:
        result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }

    return result;
  }, [recipes, favorites, filters]);

  return {
    recipes: filteredRecipes,
    allRecipes: recipes,
    favorites,
    filters,
    setFilters,
    toggleFavorite,
    addRecipe,
    updateRecipe,
    deleteRecipe,
  };
}
