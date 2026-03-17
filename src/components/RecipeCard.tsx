import { Clock, Users, Star, Heart, ChefHat, Trash2 } from 'lucide-react';
import { Recipe } from '../types/recipe';

interface RecipeCardProps {
  recipe: Recipe;
  onToggleFavorite: (id: string) => void;
  onView: (recipe: Recipe) => void;
  onDelete?: (id: string) => void;
}

const difficultyColors = {
  Kolay: 'bg-green-100 text-green-700',
  Orta: 'bg-yellow-100 text-yellow-700',
  Zor: 'bg-red-100 text-red-700',
};

export function RecipeCard({ recipe, onToggleFavorite, onView, onDelete }: RecipeCardProps) {
  const totalTime = recipe.prepTime + recipe.cookTime;

  return (
    <div
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
      onClick={() => onView(recipe)}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-gray-100">
        {recipe.image ? (
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={e => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
            <ChefHat className="w-16 h-16 text-primary-400" />
          </div>
        )}

        {/* Overlay buttons */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Favorite button */}
        <button
          onClick={e => { e.stopPropagation(); onToggleFavorite(recipe.id); }}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-md ${
            recipe.isFavorite
              ? 'bg-red-500 text-white'
              : 'bg-white/90 text-gray-600 hover:bg-white hover:text-red-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${recipe.isFavorite ? 'fill-current' : ''}`} />
        </button>

        {/* Delete button (custom recipes) */}
        {recipe.isCustom && onDelete && (
          <button
            onClick={e => { e.stopPropagation(); onDelete(recipe.id); }}
            className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white flex items-center justify-center transition-all shadow-md"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}

        {/* Category badge */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-semibold px-2.5 py-1 rounded-lg">
            {recipe.category}
          </span>
        </div>

        {/* Custom badge */}
        {recipe.isCustom && (
          <div className="absolute bottom-3 right-3">
            <span className="bg-primary-500 text-white text-xs font-semibold px-2.5 py-1 rounded-lg">
              Benim Tarifim
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-gray-900 text-base leading-snug line-clamp-2">
            {recipe.title}
          </h3>
          {recipe.rating > 0 && (
            <div className="flex items-center gap-1 shrink-0">
              <Star className="w-3.5 h-3.5 text-yellow-400 fill-current" />
              <span className="text-sm font-semibold text-gray-700">{recipe.rating}</span>
            </div>
          )}
        </div>

        <p className="text-gray-500 text-sm line-clamp-2 mb-3">{recipe.description}</p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-gray-500 text-xs">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {totalTime} dk
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {recipe.servings} kişi
            </span>
          </div>
          <span className={`text-xs font-medium px-2.5 py-1 rounded-lg ${difficultyColors[recipe.difficulty]}`}>
            {recipe.difficulty}
          </span>
        </div>

        {/* Tags */}
        {recipe.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {recipe.tags.slice(0, 3).map(tag => (
              <span key={tag} className="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
