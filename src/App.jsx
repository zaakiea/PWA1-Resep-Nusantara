// src/App.jsx
import { useState, useEffect } from "react";
import SplashScreen from "./pages/SplashScreen";
import HomePage from "./pages/HomePage";
import MakananPage from "./pages/MakananPage";
import MinumanPage from "./pages/MinumanPage";
import ProfilePage from "./pages/ProfilePage";
import FavoritePage from "./pages/FavoritePage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import DesktopNavbar from "./components/navbar/DesktopNavbar";
import MobileNavbar from "./components/navbar/MobileNavbar";
import PWABadge from "./PWABadge";
import { ResepMakanan } from "./data/makanan";
import { ResepMinuman } from "./data/minuman";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("favorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  const allRecipes = [
    ...Object.values(ResepMakanan.resep),
    ...Object.values(ResepMinuman.resep),
  ];

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const handleNavigation = (page) => {
    setSelectedRecipe(null);
    setCurrentPage(page);
  };

  const handleSelectRecipe = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleBack = () => {
    setSelectedRecipe(null);
  };

  const toggleFavorite = (recipeId) => {
    setFavorites((prevFavorites) => {
      if (prevFavorites.includes(recipeId)) {
        return prevFavorites.filter((id) => id !== recipeId);
      } else {
        return [...prevFavorites, recipeId];
      }
    });
  };

  const favoriteRecipes = allRecipes.filter((recipe) =>
    favorites.includes(recipe.id)
  );

  const renderCurrentPage = () => {
    if (selectedRecipe) {
      return <RecipeDetailPage recipe={selectedRecipe} onBack={handleBack} />;
    }

    switch (currentPage) {
      case "home":
        return (
          <HomePage
            onSelectRecipe={handleSelectRecipe}
            toggleFavorite={toggleFavorite}
            favorites={favorites}
            onNavigate={handleNavigation} // Ditambahkan untuk navigasi
          />
        );
      case "makanan":
        return (
          <MakananPage
            onSelectRecipe={handleSelectRecipe}
            toggleFavorite={toggleFavorite}
            favorites={favorites}
          />
        );
      case "minuman":
        return (
          <MinumanPage
            onSelectRecipe={handleSelectRecipe}
            toggleFavorite={toggleFavorite}
            favorites={favorites}
          />
        );
      case "favorite":
        return (
          <FavoritePage
            favoriteRecipes={favoriteRecipes}
            onSelectRecipe={handleSelectRecipe}
            toggleFavorite={toggleFavorite}
            favoriteIds={favorites}
          />
        );
      case "profile":
        return <ProfilePage />;
      default:
        return (
          <HomePage
            onSelectRecipe={handleSelectRecipe}
            toggleFavorite={toggleFavorite}
            favorites={favorites}
            onNavigate={handleNavigation} // Ditambahkan untuk navigasi
          />
        );
    }
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DesktopNavbar currentPage={currentPage} onNavigate={handleNavigation} />
      <main className="min-h-screen">{renderCurrentPage()}</main>
      <MobileNavbar currentPage={currentPage} onNavigate={handleNavigation} />
      <PWABadge />
    </div>
  );
}
