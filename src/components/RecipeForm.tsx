import { useState, useEffect } from 'react';
import { X, Plus, Trash2, ChefHat } from 'lucide-react';
import { Recipe, Category, Difficulty, Ingredient } from '../types/recipe';

interface RecipeFormProps {
  onSubmit: (recipe: Omit<Recipe, 'id' | 'createdAt' | 'rating'>) => void;
  onClose: () => void;
}

const categories: Category[] = [
  'Ana Yemek', 'Kahvaltı', 'Çorba', 'Salata', 'Tatlı', 'Vejetaryen', 'Atıştırmalık', 'İçecek'
];
const difficulties: Difficulty[] = ['Kolay', 'Orta', 'Zor'];

const emptyIngredient: Ingredient = { amount: '', unit: '', name: '' };

export function RecipeForm({ onSubmit, onClose }: RecipeFormProps) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Ana Yemek' as Category,
    difficulty: 'Kolay' as Difficulty,
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    image: '',
    tags: '',
    ingredients: [{ ...emptyIngredient }] as Ingredient[],
    steps: [''] as string[],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const update = (field: string, value: unknown) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.title.trim()) newErrors.title = 'Tarif adı gerekli';
    if (!form.description.trim()) newErrors.description = 'Açıklama gerekli';
    if (form.ingredients.every(i => !i.name.trim())) newErrors.ingredients = 'En az bir malzeme ekleyin';
    if (form.steps.every(s => !s.trim())) newErrors.steps = 'En az bir adım ekleyin';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      difficulty: form.difficulty,
      prepTime: form.prepTime,
      cookTime: form.cookTime,
      servings: form.servings,
      image: form.image.trim(),
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      ingredients: form.ingredients.filter(i => i.name.trim()),
      steps: form.steps.filter(s => s.trim()),
    });
    onClose();
  };

  const updateIngredient = (i: number, field: keyof Ingredient, value: string) => {
    const next = [...form.ingredients];
    next[i] = { ...next[i], [field]: value };
    update('ingredients', next);
  };

  const addIngredient = () => update('ingredients', [...form.ingredients, { ...emptyIngredient }]);
  const removeIngredient = (i: number) => update('ingredients', form.ingredients.filter((_, idx) => idx !== i));

  const updateStep = (i: number, value: string) => {
    const next = [...form.steps];
    next[i] = value;
    update('steps', next);
  };
  const addStep = () => update('steps', [...form.steps, '']);
  const removeStep = (i: number) => update('steps', form.steps.filter((_, idx) => idx !== i));

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-8 bg-black/60 backdrop-blur-sm overflow-y-auto"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
              <ChefHat className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Yeni Tarif Ekle</h2>
              <p className="text-xs text-gray-500">Kendi tarifini oluştur</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto max-h-[75vh]">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Tarif Adı *</label>
            <input
              type="text"
              value={form.title}
              onChange={e => update('title', e.target.value)}
              placeholder="Örn: Fırında Tavuk"
              className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.title ? 'border-red-400' : 'border-gray-200'}`}
            />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Açıklama *</label>
            <textarea
              value={form.description}
              onChange={e => update('description', e.target.value)}
              rows={2}
              placeholder="Tarifinizi kısaca tanıtın..."
              className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none ${errors.description ? 'border-red-400' : 'border-gray-200'}`}
            />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
          </div>

          {/* Category, Difficulty */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Kategori</label>
              <select
                value={form.category}
                onChange={e => update('category', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Zorluk</label>
              <select
                value={form.difficulty}
                onChange={e => update('difficulty', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>

          {/* Times & Servings */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Hazırlık (dk)', field: 'prepTime' },
              { label: 'Pişirme (dk)', field: 'cookTime' },
              { label: 'Kaç Kişilik', field: 'servings' },
            ].map(({ label, field }) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                <input
                  type="number"
                  min="0"
                  value={form[field as keyof typeof form] as number}
                  onChange={e => update(field, parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            ))}
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Fotoğraf URL (isteğe bağlı)</label>
            <input
              type="url"
              value={form.image}
              onChange={e => update('image', e.target.value)}
              placeholder="https://..."
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Etiketler (virgülle ayır)</label>
            <input
              type="text"
              value={form.tags}
              onChange={e => update('tags', e.target.value)}
              placeholder="kolay, vejetaryen, hızlı"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Ingredients */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">Malzemeler *</label>
              <button type="button" onClick={addIngredient} className="flex items-center gap-1 text-primary-600 hover:text-primary-800 text-sm font-medium">
                <Plus className="w-4 h-4" /> Ekle
              </button>
            </div>
            {errors.ingredients && <p className="text-red-500 text-xs mb-2">{errors.ingredients}</p>}
            <div className="space-y-2">
              {form.ingredients.map((ing, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    value={ing.amount}
                    onChange={e => updateIngredient(i, 'amount', e.target.value)}
                    placeholder="Miktar"
                    className="w-20 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <input
                    type="text"
                    value={ing.unit}
                    onChange={e => updateIngredient(i, 'unit', e.target.value)}
                    placeholder="Birim"
                    className="w-24 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <input
                    type="text"
                    value={ing.name}
                    onChange={e => updateIngredient(i, 'name', e.target.value)}
                    placeholder="Malzeme adı"
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  {form.ingredients.length > 1 && (
                    <button type="button" onClick={() => removeIngredient(i)} className="text-red-400 hover:text-red-600 p-2">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">Hazırlanış Adımları *</label>
              <button type="button" onClick={addStep} className="flex items-center gap-1 text-primary-600 hover:text-primary-800 text-sm font-medium">
                <Plus className="w-4 h-4" /> Ekle
              </button>
            </div>
            {errors.steps && <p className="text-red-500 text-xs mb-2">{errors.steps}</p>}
            <div className="space-y-2">
              {form.steps.map((step, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-7 h-7 rounded-full bg-primary-500 text-white text-sm font-bold flex items-center justify-center shrink-0 mt-2">
                    {i + 1}
                  </div>
                  <textarea
                    value={step}
                    onChange={e => updateStep(i, e.target.value)}
                    rows={2}
                    placeholder={`${i + 1}. adım...`}
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                  />
                  {form.steps.length > 1 && (
                    <button type="button" onClick={() => removeStep(i)} className="text-red-400 hover:text-red-600 p-2 mt-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-gray-200 rounded-2xl font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              className="flex-1 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-2xl font-medium transition-colors shadow-sm"
            >
              Tarifi Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
