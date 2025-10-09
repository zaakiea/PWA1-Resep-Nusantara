// src/pages/MakananPage.jsx
import { useState, useEffect, useMemo } from "react"; // 1. Impor useMemo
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

  // 2. Gunakan useMemo agar array tidak dibuat ulang setiap render
  const allMakanan = useMemo(() => Object.values(ResepMakanan.resep), []);

  useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    const filtered = allMakanan.filter((recipe) =>
      recipe.name.toLowerCase().includes(lowercasedQuery)
    );
    setFilteredRecipes(filtered);
    setCurrentPage(1);
  }, [searchQuery, allMakanan]);

  const indexOfLastRecipe = currentPage * recipesPerPage;
  const indexOfFirstRecipe = indexOfLastRecipe - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(
    indexOfFirstRecipe,
    indexOfLastRecipe
  );
  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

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
