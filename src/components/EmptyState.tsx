import { ChefHat, Heart, Search } from 'lucide-react';

interface EmptyStateProps {
  type: 'search' | 'favorites' | 'empty';
  onClear?: () => void;
  onAdd?: () => void;
}

export function EmptyState({ type, onClear, onAdd }: EmptyStateProps) {
  if (type === 'search') {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center mb-4">
          <Search className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Tarif bulunamadı</h3>
        <p className="text-gray-500 mb-6 max-w-sm">
          Arama kriterlerinize uygun tarif yok. Farklı bir kelime deneyin veya filtreleri temizleyin.
        </p>
        {onClear && (
          <button
            onClick={onClear}
            className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2.5 rounded-xl font-medium transition-colors"
          >
            Filtreleri Temizle
          </button>
        )}
      </div>
    );
  }

  if (type === 'favorites') {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center mb-4">
          <Heart className="w-10 h-10 text-red-300" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Henüz favori tarif yok</h3>
        <p className="text-gray-500 mb-6 max-w-sm">
          Beğendiğiniz tariflerin kalp ikonuna basarak favorilerinize ekleyebilirsiniz.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 bg-primary-50 rounded-3xl flex items-center justify-center mb-4">
        <ChefHat className="w-10 h-10 text-primary-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Henüz tarif yok</h3>
      <p className="text-gray-500 mb-6 max-w-sm">
        İlk tarifinizi ekleyin ve lezzetli yemekleri keşfetmeye başlayın!
      </p>
      {onAdd && (
        <button
          onClick={onAdd}
          className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2.5 rounded-xl font-medium transition-colors"
        >
          İlk Tarifi Ekle
        </button>
      )}
    </div>
  );
}
