// src/pages/FavoritePage.jsx
import RecipeGrid from "../components/makanan/RecipeGrid";

export default function FavoritePage({
  favoriteRecipes, // Nama prop diubah dari 'favorites'
  onSelectRecipe,
  toggleFavorite,
  favoriteIds, // Prop baru untuk daftar ID
}) {
  // Pengaman untuk mencegah error jika prop tidak terdefinisi
  if (!favoriteRecipes || !favoriteIds) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500 text-lg">Memuat resep favorit...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-red-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-800 text-center mb-4">
          Resep Favorit Anda
        </h1>
        <p className="text-center text-slate-500 max-w-2xl mx-auto mb-8">
          Inilah kumpulan resep-resep yang telah Anda simpan. Selamat memasak!
        </p>
        {favoriteRecipes.length > 0 ? (
          <RecipeGrid
            recipes={favoriteRecipes}
            onSelectRecipe={onSelectRecipe}
            toggleFavorite={toggleFavorite}
            favorites={favoriteIds} // Menggunakan prop baru yang berisi daftar ID
          />
        ) : (
          <div className="text-center py-16">
            <p className="text-slate-500 text-lg">
              Anda belum memiliki resep favorit.
            </p>
            <p className="text-slate-400 mt-2">
              Coba tambahkan beberapa resep yang Anda suka!
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
