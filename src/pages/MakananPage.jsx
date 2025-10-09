// src/pages/MakananPage.jsx
import { useState, useEffect } from "react";
import { ResepMakanan } from "../data/makanan";
import RecipeGrid from "../components/makanan/RecipeGrid";
import SearchBar from "../components/common/SearchBar";
import Pagination from "../components/common/Pagination";

export default function MakananPage({
  onSelectRecipe,
  toggleFavorite,
  favorites,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [recipesPerPage] = useState(3);
  const allMakanan = Object.values(ResepMakanan.resep);

  useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    const filtered = allMakanan.filter((recipe) =>
      recipe.name.toLowerCase().includes(lowercasedQuery)
    );
    setFilteredRecipes(filtered);
    setCurrentPage(1); // Selalu kembali ke halaman 1 saat ada pencarian baru
  }, [searchQuery]);

  // Kalkulasi untuk data yang akan ditampilkan di halaman saat ini
  const indexOfLastRecipe = currentPage * recipesPerPage;
  const indexOfFirstRecipe = indexOfLastRecipe - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(
    indexOfFirstRecipe,
    indexOfLastRecipe
  );
  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

  // Fungsi yang akan dijalankan saat tombol paginasi di-klik
  const handlePageChange = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <SearchBar
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari resep makanan..."
        />
        <RecipeGrid
          recipes={currentRecipes}
          onSelectRecipe={onSelectRecipe}
          toggleFavorite={toggleFavorite}
          favorites={favorites}
        />

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </main>
    </div>
  );
}
