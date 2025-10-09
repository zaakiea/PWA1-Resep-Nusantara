// src/pages/RecipeDetailPage.jsx
import { ArrowLeft, Clock, ChefHat, Star } from "lucide-react";

export default function RecipeDetailPage({ recipe, onBack }) {
  // Pengaman jika objek 'recipe' tidak ada
  if (!recipe) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Resep tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 pb-20">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          <span className="font-semibold">Kembali</span>
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <img
            src={recipe.image_url}
            alt={recipe.name}
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="p-6 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              {recipe.name}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 text-slate-600">
              <div className="flex items-center space-x-2">
                <Clock size={18} />
                {/* Pengaman jika 'ingredients' tidak ada */}
                <span>{recipe.ingredients?.length || 0} bahan</span>
              </div>
              <div className="flex items-center space-x-2">
                <ChefHat size={18} />
                {/* Pengaman jika 'steps' tidak ada */}
                <span>{recipe.steps?.length || 0} langkah</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star size={18} className="text-yellow-500" />
                <span>4.8</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <h2 className="text-xl font-semibold text-slate-800 mb-4 border-b-2 border-blue-200 pb-2">
                  Bahan-Bahan
                </h2>
                <ul className="space-y-2 list-disc list-inside text-slate-700">
                  {/* Pengaman jika 'ingredients' tidak ada */}
                  {recipe.ingredients?.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                  )) || <li>Tidak ada data bahan.</li>}
                </ul>
              </div>

              <div className="md:col-span-2">
                <h2 className="text-xl font-semibold text-slate-800 mb-4 border-b-2 border-blue-200 pb-2">
                  Langkah-Langkah
                </h2>
                <ol className="space-y-4 text-slate-700">
                  {/* Pengaman jika 'steps' tidak ada */}
                  {recipe.steps?.map((step, index) => (
                    <li key={index} className="flex items-start">
                      <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-sm mr-4 flex-shrink-0">
                        {index + 1}
                      </span>
                      <span className="flex-1">{step}</span>
                    </li>
                  )) || <li>Tidak ada data langkah-langkah.</li>}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
