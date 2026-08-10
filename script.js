const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const randomBtn = document.getElementById('random-btn');
const resultsGrid = document.getElementById('results-grid');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');
const modal = document.getElementById('recipe-modal');
const closeModal = document.getElementById('close-modal');
const modalBody = document.getElementById('modal-body');
const categoryBtns = document.querySelectorAll('.cat-btn');

const API_BASE = 'https://www.themealdb.com/api/json/v1/1/';

document.addEventListener('DOMContentLoaded', () => {
    fetchMeals(`${API_BASE}search.php?s=pasta`);
});

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        fetchMeals(`${API_BASE}search.php?s=${query}`);
        updateActiveCategory('all');
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

randomBtn.addEventListener('click', async () => {
    showLoading();
    try {
        const res = await fetch(`${API_BASE}random.php`);
        const data = await res.json();
        if (data.meals) {
            openModal(data.meals[0]);
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
});

categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const cat = btn.dataset.cat;
        updateActiveCategory(cat);
        searchInput.value = '';
        if (cat === 'all') {
            fetchMeals(`${API_BASE}search.php?s=`);
        } else {
            fetchMeals(`${API_BASE}filter.php?c=${cat}`);
        }
    });
});

closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
    modalBody.innerHTML = '';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal.click();
    }
});

function updateActiveCategory(cat) {
    categoryBtns.forEach(b => b.classList.remove('active'));
    const activeBtn = document.querySelector(`.cat-btn[data-cat="${cat}"]`);
    if (activeBtn) activeBtn.classList.add('active');
}

async function fetchMeals(url) {
    showLoading();
    try {
        const res = await fetch(url);
        const data = await res.json();
        displayMeals(data.meals);
    } catch (err) {
        console.error(err);
        showError();
    }
}

function displayMeals(meals) {
    hideLoading();
    resultsGrid.innerHTML = '';
    
    if (!meals) {
        showError();
        return;
    }
    
    errorMessage.classList.add('hidden');
    resultsGrid.classList.remove('hidden');
    
    meals.forEach(meal => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}" loading="lazy">
            </div>
            <div class="card-overlay">
                <h3 class="card-title">${meal.strMeal}</h3>
                <div class="card-meta">
                    ${meal.strCategory ? `<span class="badge">${meal.strCategory}</span>` : ''}
                    ${meal.strArea ? `<span class="badge">${meal.strArea}</span>` : ''}
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => fetchMealDetails(meal.idMeal));
        resultsGrid.appendChild(card);
    });
}

async function fetchMealDetails(id) {
    showLoading();
    try {
        const res = await fetch(`${API_BASE}lookup.php?i=${id}`);
        const data = await res.json();
        if (data.meals) {
            openModal(data.meals[0]);
        }
    } catch (err) {
        console.error(err);
    } finally {
        hideLoading();
    }
}

function openModal(meal) {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            ingredients.push(`${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}`);
        } else {
            break;
        }
    }

    modalBody.innerHTML = `
        <div class="recipe-header">
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="recipe-img">
            <div class="recipe-info">
                <h2 class="recipe-title">${meal.strMeal}</h2>
                <div class="recipe-tags">
                    <span class="tag">${meal.strCategory || 'N/A'}</span>
                    <span class="tag">${meal.strArea || 'N/A'}</span>
                </div>
                <h3>Ingredients</h3>
                <ul class="ingredients-list">
                    ${ingredients.map(ing => `<li>${ing}</li>`).join('')}
                </ul>
            </div>
        </div>
        <div class="recipe-details">
            <h3>Instructions</h3>
            <p class="instructions">${meal.strInstructions}</p>
            ${meal.strYoutube ? `<a href="${meal.strYoutube}" target="_blank" class="yt-link">Watch on YouTube</a>` : ''}
        </div>
    `;
    
    modal.classList.remove('hidden');
}

function showLoading() {
    loading.classList.remove('hidden');
    resultsGrid.classList.add('hidden');
    errorMessage.classList.add('hidden');
}

function hideLoading() {
    loading.classList.add('hidden');
}

function showError() {
    hideLoading();
    resultsGrid.classList.add('hidden');
    errorMessage.classList.remove('hidden');
}
