import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import RecipeCard from "./components/RecipeCard";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);

  const APP_ID = "Venkata Bharani-18";
  const APP_KEY = "242005";

  const getRecipes = async (query) => {
    const response = await fetch(
      `https://api.edamam.com/search?q=${query}&app_id=${APP_ID}&app_key=${APP_KEY}`
    );
    const data = await response.json();
    setRecipes(data.hits);
  };

  return (
    <div className="App">
      <h1>🍴 Recipe Finder</h1>
      <SearchBar onSearch={getRecipes} />
      <div className="recipe-grid">
        {recipes.map((item, index) => (
          <RecipeCard key={index} recipe={item.recipe} />
        ))}
      </div>
    </div>
  );
}

export default App;
