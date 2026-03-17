import { useState } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { RecipeCard } from './components/RecipeCard';
import { RecipeModal } from './components/RecipeModal';
import { RecipeForm } from './components/RecipeForm';
import { EmptyState } from './components/EmptyState';
import { useRecipes } from './hooks/useRecipes';
import { Recipe } from './types/recipe';

export default function App() {
  const {
    recipes,
    favorites,
    filters,
    setFilters,
    toggleFavorite,
    addRecipe,
    deleteRecipe,
  } = useRecipes();

  const [activeTab, setActiveTab] = useState<'all' | 'favorites'>('all');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [showForm, setShowForm] = useState(false);

  const handleTabChange = (tab: 'all' | 'favorites') => {
    setActiveTab(tab);
    setFilters({ ...filters, favoritesOnly: tab === 'favorites' });
  };

  const clearFilters = () => {
    setFilters({
      ...filters,
      search: '',
      category: 'Tümü',
      difficulty: 'Tümü',
    });
  };

  const hasActiveSearch = filters.search || filters.category !== 'Tümü' || filters.difficulty !== 'Tümü';
  const emptyType = activeTab === 'favorites' ? 'favorites' : hasActiveSearch ? 'search' : 'empty';

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        favoritesCount={favorites.size}
        onAddRecipe={() => setShowForm(true)}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Banner */}
        {activeTab === 'all' && !filters.search && filters.category === 'Tümü' && (
          <div className="relative overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-orange-700 rounded-3xl p-8 mb-8 text-white">
            <div className="relative z-10">
              <p className="text-primary-100 text-sm font-medium mb-2">Hoşgeldiniz!</p>
              <h2 className="text-3xl font-bold mb-3">Lezzetli Tarifler Keşfet</h2>
              <p className="text-primary-100 max-w-lg mb-6">
                Türk ve dünya mutfağından yüzlerce tarif. Kolaydan zora, kahvaltıdan tatlıya her şey burada.
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="bg-white text-primary-600 hover:bg-primary-50 px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-md"
              >
                + Kendi Tarifini Ekle
              </button>
            </div>
            {/* Decorative */}
            <div className="absolute -right-8 -top-8 w-48 h-48 bg-white/10 rounded-full" />
            <div className="absolute -right-4 -bottom-12 w-64 h-64 bg-white/5 rounded-full" />
            <div className="absolute right-24 top-4 text-6xl select-none">🍳</div>
            <div className="absolute right-8 bottom-4 text-4xl select-none">🥗</div>
          </div>
        )}

        {/* Search & Filters */}
        <div className="mb-6">
          <SearchBar
            filters={filters}
            onFiltersChange={setFilters}
            totalCount={recipes.length}
          />
        </div>

        {/* Recipe Grid */}
        {recipes.length === 0 ? (
          <EmptyState
            type={emptyType}
            onClear={hasActiveSearch ? clearFilters : undefined}
            onAdd={() => setShowForm(true)}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {recipes.map(recipe => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onToggleFavorite={toggleFavorite}
                onView={setSelectedRecipe}
                onDelete={recipe.isCustom ? deleteRecipe : undefined}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-gray-600">
              <span className="text-2xl">🍳</span>
              <span className="font-semibold text-gray-900">Netfily Recipes</span>
              <span>- Lezzetli tarifler için tek adres</span>
            </div>
            <p className="text-gray-400 text-sm">© 2024 Netfily. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
          onToggleFavorite={(id) => {
            toggleFavorite(id);
            setSelectedRecipe(prev => prev ? { ...prev, isFavorite: !prev.isFavorite } : null);
          }}
        />
      )}

      {showForm && (
        <RecipeForm
          onSubmit={addRecipe}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
