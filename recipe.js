const recipeContainer = document.getElementById("recipeContainer");
const sidebar = document.getElementById("sidebar");

let currentInstructions = "";

// Toggle sidebar
function toggleMenu() {
    sidebar.classList.toggle("active");
}

// Check login before showing page
if (localStorage.getItem("isLoggedIn") !== "true") {
  window.location.href = "index.html"; 
//   login.html
}
// --------------------------------------------------------------------------
function toggleTheme() {
  document.body.classList.toggle("dark-theme");

  const icon = document.getElementById("theme-icon");

  if (document.body.classList.contains("dark-theme")) {
    icon.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    icon.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
}

/* Load saved theme */
window.onload = () => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    document.getElementById("theme-icon").textContent = "☀️";
  }
};
// -----------------------------------------------------------------------------

// Search recipe
async function searchRecipe() {
    const query = document.getElementById("searchInput").value;
    if (!query) return alert("Enter recipe name");

    const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const data = await res.json();
    displayRecipes(data.meals);
}

// Random recipe
async function randomRecipe() {
    const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/random.php"
    );
    const data = await res.json();
    displayRecipes(data.meals);
}

// Display recipes
function displayRecipes(meals) {
    recipeContainer.innerHTML = "";

    if (!meals) {
        recipeContainer.innerHTML = "<p>No recipe found.</p>";
        return;
    }

    meals.forEach(meal => {
        const card = document.createElement("div");
        card.className = "recipe-card";

        card.innerHTML = `
            <img src="${meal.strMealThumb}">
            <h4>${meal.strMeal}</h4>
        `;

        card.onclick = () => openRecipe(meal);
        recipeContainer.appendChild(card);
    });
}

// Open recipe modal
function openRecipe(meal) {
    document.getElementById("recipeModal").style.display = "block";
    document.getElementById("modalTitle").innerText = meal.strMeal;
    document.getElementById("modalImage").src = meal.strMealThumb;

    currentInstructions = meal.strInstructions;
    document.getElementById("modalInstructions").innerText = currentInstructions;

    if (meal.strYoutube) {
        const videoId = meal.strYoutube.split("v=")[1];
        document.getElementById("modalVideo").src =
            `https://www.youtube.com/embed/${videoId}`;
    }
}

// Close modal
function closeModal() {
    document.getElementById("recipeModal").style.display = "none";
    document.getElementById("modalVideo").src = "";
}

// Language toggle
function setLanguage(lang) {
    if (lang === "en") {
        document.getElementById("modalInstructions").innerText =
            currentInstructions;
    } else {
        document.getElementById("modalInstructions").innerText =
            "👉 சமையல் வழிமுறைகள் (Demo Translation):\n\n" + currentInstructions;
    }
}
