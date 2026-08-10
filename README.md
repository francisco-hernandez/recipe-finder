# 🍽️ Recipe Finder

> A recipe search app powered by the MealDB REST API — find thousands of recipes with ingredients, instructions, and video tutorials.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![REST API](https://img.shields.io/badge/REST_API-MealDB-orange?style=for-the-badge)

---

## 🔴 Live Demo

👉 **[Find Recipes →](https://francisco-hernandez-recipe-finder.vercel.app/)**

---

## ✨ Features

- 🔍 **Live search** — find any meal by name using the MealDB API
- 🎲 **Surprise Me!** — fetches a random recipe with one click
- 🏷️ **Category filters** — browse by Breakfast, Chicken, Seafood, Vegetarian, and more
- 🖼️ **Responsive card grid** — meal photo, name, category, and country of origin
- 📖 **Full recipe modal** — large photo, ingredient list with measurements, step-by-step instructions, and a YouTube video link
- ⏳ **Shimmer loading skeletons** — animated placeholders while fetching data
- ❌ **Empty state** — friendly error message if no results are found
- 🚀 **Auto-loads** content on page open — no blank screen on arrival
- 📱 **Fully responsive** — works on mobile, tablet, and desktop

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Semantic structure, modal overlay |
| CSS3 | Dark theme, glassmorphism, shimmer skeletons, animations |
| JavaScript (ES6+) | Fetch API, async/await, dynamic DOM rendering |
| MealDB API | Free public recipe database |
| Google Fonts | Outfit — modern typography |

---

## 🌐 API Used

This project uses the **[MealDB API](https://www.themealdb.com/)** — a free, open meal database.

| Endpoint | Usage |
|----------|-------|
| `/search.php?s=query` | Search meals by name |
| `/random.php` | Fetch a random meal |
| `/filter.php?c=category` | Filter by category |
| `/lookup.php?i=id` | Get full meal details |

No API key required — 100% free.

---

## 🎨 Design Highlights

- **Warm dark food theme** — background `#0a0a0a`, accent `#f97316` (orange), `#eab308` (yellow)
- **Card hover zoom** — image scales smoothly on hover with gradient overlay
- **Modal backdrop blur** — `backdrop-filter: blur()` for the recipe detail overlay
- **Shimmer animation** — CSS keyframe animation on skeleton loading cards

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/francisco-hernandez/recipe-finder.git

# Open in browser (no server needed)
cd recipe-finder
start index.html   # Windows
open index.html    # macOS
```

---

## 📁 Project Structure

```
recipe-finder/
├── index.html      # App layout, search bar, grid, modal
├── style.css       # Dark food theme, skeletons, modal, animations
└── script.js       # MealDB API calls, async/await, DOM rendering
```

---

## 🧑‍💻 Author

**Francisco Hernandez**  
[![GitHub](https://img.shields.io/badge/GitHub-francisco--hernandez-181717?style=flat&logo=github)](https://github.com/francisco-hernandez)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
