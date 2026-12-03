// Search recipes by name

function searchRecipes() {

    let input = document.getElementById("searchInput")
        .value.toLowerCase();

    let recipes = document.getElementsByClassName("recipe-card");

    for (let i = 0; i < recipes.length; i++) {

        let name = recipes[i].getAttribute("data-name")
            .toLowerCase();

        if (name.includes(input)) {
            recipes[i].style.display = "block";
        }
        else {
            recipes[i].style.display = "none";
        }
    }
}


// Filter recipes by category

function filterRecipes() {

    let category = document.getElementById("categoryFilter").value;

    let recipes = document.getElementsByClassName("recipe-card");

    for (let i = 0; i < recipes.length; i++) {

        let recipeCategory = recipes[i].getAttribute("data-category");

        if (category === "all" || recipeCategory === category) {
            recipes[i].style.display = "block";
        }
        else {
            recipes[i].style.display = "none";
        }
    }
}


// Select category using Explore button

function selectCategory(category) {

    document.getElementById("categoryFilter").value = category;

    filterRecipes();
}


// Sort recipes by rating or popularity

function sortRecipes() {

    let sortValue = document.getElementById("sortFilter").value;

    let container = document.getElementById("recipeContainer");

    let recipes = Array.from(
        container.getElementsByClassName("recipe-card")
    );

    if (sortValue === "rating") {

        recipes.sort(function(a, b) {
            return b.dataset.rating - a.dataset.rating;
        });

    }

    else if (sortValue === "popularity") {

        recipes.sort(function(a, b) {
            return b.dataset.popularity - a.dataset.popularity;
        });

    }

    recipes.forEach(function(recipe) {
        container.appendChild(recipe);
    });

}