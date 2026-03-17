import { Search, X } from 'lucide-react';
import { FilterState, Category, Difficulty, SortOption } from '../types/recipe';

interface SearchBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  totalCount: number;
}

const categories: (Category | 'Tümü')[] = [
  'Tümü', 'Ana Yemek', 'Kahvaltı', 'Çorba', 'Salata', 'Tatlı', 'Vejetaryen', 'Atıştırmalık', 'İçecek'
];

const difficulties: (Difficulty | 'Tümü')[] = ['Tümü', 'Kolay', 'Orta', 'Zor'];

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'En Yeni' },
  { value: 'rating', label: 'En Yüksek Puan' },
  { value: 'prepTime', label: 'En Hızlı' },
  { value: 'title', label: 'A-Z' },
];

export function SearchBar({ filters, onFiltersChange, totalCount }: SearchBarProps) {
  const update = (partial: Partial<FilterState>) => {
    onFiltersChange({ ...filters, ...partial });
  };

  const hasActiveFilters =
    filters.search || filters.category !== 'Tümü' || filters.difficulty !== 'Tümü';

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Tarif, malzeme veya etiket ara..."
          value={filters.search}
          onChange={e => update({ search: e.target.value })}
          className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-sm"
        />
        {filters.search && (
          <button
            onClick={() => update({ search: '' })}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {/* Category Filter */}
          <div className="flex gap-1 bg-white border border-gray-200 rounded-xl p-1 shadow-sm overflow-x-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => update({ category: cat })}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  filters.category === cat
                    ? 'bg-primary-500 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Difficulty Filter */}
          <div className="flex gap-1 bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
            {difficulties.map(diff => (
              <button
                key={diff}
                onClick={() => update({ difficulty: diff })}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filters.difficulty === diff
                    ? diff === 'Kolay'
                      ? 'bg-green-500 text-white'
                      : diff === 'Orta'
                      ? 'bg-yellow-500 text-white'
                      : diff === 'Zor'
                      ? 'bg-red-500 text-white'
                      : 'bg-primary-500 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {hasActiveFilters && (
            <button
              onClick={() => onFiltersChange({
                ...filters,
                search: '',
                category: 'Tümü',
                difficulty: 'Tümü'
              })}
              className="text-xs text-primary-600 hover:text-primary-800 font-medium"
            >
              Filtreleri Temizle
            </button>
          )}

          {/* Sort */}
          <select
            value={filters.sort}
            onChange={e => update({ sort: e.target.value as SortOption })}
            className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-sm"
          >
            {sortOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          <span className="text-sm text-gray-500 font-medium whitespace-nowrap">
            {totalCount} tarif
          </span>
        </div>
      </div>
    </div>
  );
}
