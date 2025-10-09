// src/pages/HomePage.jsx
import { useState, useMemo } from "react";
import { ResepMakanan } from "../data/makanan";
import { ResepMinuman } from "../data/minuman";
import HeroSection from "../components/home/HeroSection";
import FeaturedMakananSection from "../components/home/FeaturedMakananSection";
import FeaturedMinumanSection from "../components/home/FeaturedMinumanSection";
import SearchBar from "../components/common/SearchBar";

export default function HomePage({
  onSelectRecipe,
  toggleFavorite,
  favorites,
  onNavigate, // Terima prop onNavigate
}) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const allMakanan = useMemo(() => Object.values(ResepMakanan.resep), []);
  const allMinuman = useMemo(() => Object.values(ResepMinuman.resep), []);

  let displayedMakanan;
  let displayedMinuman;

  if (searchQuery.trim() === "") {
    displayedMakanan = allMakanan.slice(0, 3);
    displayedMinuman = allMinuman.slice(0, 2);
  } else {
    const lowercasedQuery = searchQuery.toLowerCase();
    displayedMakanan = allMakanan.filter((recipe) =>
      recipe.name.toLowerCase().includes(lowercasedQuery)
    );
    displayedMinuman = allMinuman.filter((recipe) =>
      recipe.name.toLowerCase().includes(lowercasedQuery)
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      <HeroSection />
      <main className="max-w-7xl mx-auto px-4 md:px-8 space-y-12 md:space-y-16">
        <SearchBar
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Cari resep..."
        />
        <FeaturedMakananSection
          featuredMakanan={displayedMakanan}
          onSelectRecipe={onSelectRecipe}
          toggleFavorite={toggleFavorite}
          favorites={favorites}
          onNavigate={() => onNavigate("makanan")} // Teruskan ke komponen Makanan
        />
        <FeaturedMinumanSection
          featuredMinuman={displayedMinuman}
          onSelectRecipe={onSelectRecipe}
          toggleFavorite={toggleFavorite}
          favorites={favorites}
          onNavigate={() => onNavigate("minuman")} // Teruskan ke komponen Minuman
        />
      </main>
    </div>
  );
}
