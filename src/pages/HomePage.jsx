// src/pages/HomePage.jsx
import { useState } from "react";
import { ResepMakanan } from "../data/makanan";
import { ResepMinuman } from "../data/minuman";
import HeroSection from "../components/home/HeroSection";
import FeaturedMakananSection from "../components/home/FeaturedMakananSection";
import FeaturedMinumanSection from "../components/home/FeaturedMinumanSection";
import SearchBar from "../components/common/SearchBar";

export default function HomePage({ onSelectRecipe }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  // Logika filter dipindahkan langsung ke dalam render function
  const allMakanan = Object.values(ResepMakanan.resep);
  const allMinuman = Object.values(ResepMinuman.resep);

  let displayedMakanan;
  let displayedMinuman;

  if (searchQuery.trim() === "") {
    // Jika search bar kosong, tampilkan resep unggulan
    displayedMakanan = allMakanan.slice(0, 3);
    displayedMinuman = allMinuman.slice(0, 2);
  } else {
    const lowercasedQuery = searchQuery.toLowerCase();
    // Jika ada query, filter semua resep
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
      {/* Main Content */}
      <main
        className="max-w-7xl mx-auto px-4 md:px-8
space-y-12 md:space-y-16"
      >
        <SearchBar
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Cari resep..."
        />
        <FeaturedMakananSection
          featuredMakanan={displayedMakanan}
          onSelectRecipe={onSelectRecipe}
        />
        <FeaturedMinumanSection
          featuredMinuman={displayedMinuman}
          onSelectRecipe={onSelectRecipe}
        />
      </main>
    </div>
  );
}
