import { useState } from "react";

const categories = [
  "All",
  "Music",
  "Gaming",
  "Live",
  "News",
  "Sports",
  "Learning",
  "Comedy",
  "Movies",
  "Cooking",
  "Technology",
];

const ButtonList = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((name) => (
        <button
          key={name}
          onClick={() => setActiveCategory(name)}
          className={`category-btn ${activeCategory === name ? "category-btn-active" : ""}`}
        >
          {name}
        </button>
      ))}
    </div>
  );
};

export default ButtonList;
