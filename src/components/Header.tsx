import { ChefHat, Heart, Plus } from 'lucide-react';

interface HeaderProps {
  favoritesCount: number;
  onAddRecipe: () => void;
  activeTab: 'all' | 'favorites';
  onTabChange: (tab: 'all' | 'favorites') => void;
}

export function Header({ favoritesCount, onAddRecipe, activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-md">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-none">Netfily</h1>
              <p className="text-xs text-primary-600 font-medium">Recipes</p>
            </div>
          </div>

          {/* Nav Tabs */}
          <nav className="hidden sm:flex items-center gap-1 bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => onTabChange('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'all'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Tüm Tarifler
            </button>
            <button
              onClick={() => onTabChange('favorites')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'favorites'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Heart className="w-4 h-4" />
              Favoriler
              {favoritesCount > 0 && (
                <span className="bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </button>
          </nav>

          {/* Add Button */}
          <button
            onClick={onAddRecipe}
            className="flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-sm hover:shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Tarif Ekle</span>
          </button>
        </div>

        {/* Mobile Nav */}
        <div className="sm:hidden flex gap-1 pb-3">
          <button
            onClick={() => onTabChange('all')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'all'
                ? 'bg-primary-50 text-primary-700'
                : 'text-gray-500'
            }`}
          >
            Tüm Tarifler
          </button>
          <button
            onClick={() => onTabChange('favorites')}
            className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'favorites'
                ? 'bg-primary-50 text-primary-700'
                : 'text-gray-500'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            Favoriler
            {favoritesCount > 0 && (
              <span className="bg-primary-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
