import { useEffect } from 'react';
import { X, Clock, Users, Star, Heart, ChefHat, CheckCircle } from 'lucide-react';
import { Recipe } from '../types/recipe';

interface RecipeModalProps {
  recipe: Recipe;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
}

const difficultyColors = {
  Kolay: 'bg-green-100 text-green-700',
  Orta: 'bg-yellow-100 text-yellow-700',
  Zor: 'bg-red-100 text-red-700',
};

export function RecipeModal({ recipe, onClose, onToggleFavorite }: RecipeModalProps) {
  const totalTime = recipe.prepTime + recipe.cookTime;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-8 bg-black/60 backdrop-blur-sm overflow-y-auto"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl">
        {/* Hero Image */}
        <div className="relative h-72 bg-gray-100">
          {recipe.image ? (
            <img
              src={recipe.image}
              alt={recipe.title}
              className="w-full h-full object-cover"
              onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
              <ChefHat className="w-24 h-24 text-primary-400" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          {/* Top buttons */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-gray-700 hover:bg-white flex items-center justify-center transition-all shadow-md"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            onClick={() => onToggleFavorite(recipe.id)}
            className={`absolute top-4 right-16 w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-md ${
              recipe.isFavorite ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-700 hover:bg-white hover:text-red-500'
            }`}
          >
            <Heart className={`w-5 h-5 ${recipe.isFavorite ? 'fill-current' : ''}`} />
          </button>

          {/* Title overlay */}
          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-lg">
                {recipe.category}
              </span>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${difficultyColors[recipe.difficulty]}`}>
                {recipe.difficulty}
              </span>
              {recipe.isCustom && (
                <span className="bg-primary-500 text-white text-xs font-semibold px-2.5 py-1 rounded-lg">
                  Benim Tarifim
                </span>
              )}
            </div>
            <h2 className="text-2xl font-bold text-white drop-shadow-md">{recipe.title}</h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <p className="text-gray-600">{recipe.description}</p>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: Clock, label: 'Hazırlık', value: `${recipe.prepTime} dk` },
              { icon: Clock, label: 'Pişirme', value: `${recipe.cookTime} dk` },
              { icon: Clock, label: 'Toplam', value: `${totalTime} dk` },
              { icon: Users, label: 'Kişi', value: `${recipe.servings}` },
            ].map(stat => (
              <div key={stat.label} className="text-center bg-gray-50 rounded-2xl p-3">
                <stat.icon className="w-5 h-5 text-primary-500 mx-auto mb-1" />
                <div className="text-base font-semibold text-gray-900">{stat.value}</div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Rating */}
          {recipe.rating > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1,2,3,4,5].map(star => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${star <= Math.round(recipe.rating) ? 'text-yellow-400 fill-current' : 'text-gray-200'}`}
                  />
                ))}
              </div>
              <span className="text-gray-600 font-medium">{recipe.rating} / 5</span>
            </div>
          )}

          {/* Ingredients */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Malzemeler</h3>
            <ul className="grid sm:grid-cols-2 gap-2">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-center gap-3 bg-orange-50 rounded-xl px-4 py-2.5">
                  <div className="w-2 h-2 rounded-full bg-primary-400 shrink-0" />
                  <span className="text-gray-700 text-sm">
                    <strong>{ing.amount} {ing.unit}</strong> {ing.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Steps */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Hazırlanışı</h3>
            <ol className="space-y-3">
              {recipe.steps.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <div className="w-7 h-7 rounded-full bg-primary-500 text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-gray-700 pt-0.5">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Tags */}
          {recipe.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
              {recipe.tags.map(tag => (
                <span key={tag} className="text-sm text-primary-700 bg-primary-50 px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Close button */}
          <button
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white py-3 rounded-2xl font-medium transition-colors"
          >
            <CheckCircle className="w-5 h-5" />
            Tamam
          </button>
        </div>
      </div>
    </div>
  );
}
