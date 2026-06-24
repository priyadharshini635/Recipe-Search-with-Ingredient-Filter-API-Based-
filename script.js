async function searchRecipes() {
    const ingredient = document.getElementById("ingredientInput").value.trim();
    const recipeContainer = document.getElementById("recipeContainer");

    recipeContainer.innerHTML = "";

    if (ingredient === "") {
        alert("Please enter an ingredient!");
        return;
    }

    try {
        const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
        );

        const data = await response.json();

        // Conditional Rendering - No Results
        if (!data.meals) {
            recipeContainer.innerHTML =
                `<p class="no-result">No recipes found for "${ingredient}"</p>`;
            return;
        }

        data.meals.forEach(recipe => {
            const card = document.createElement("div");
            card.classList.add("recipe-card");

            card.innerHTML = `
                <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
                <h3>${recipe.strMeal}</h3>
                <p><strong>Recipe ID:</strong> ${recipe.idMeal}</p>
            `;

            recipeContainer.appendChild(card);
        });

    } catch (error) {
        recipeContainer.innerHTML =
            `<p class="no-result">Error fetching recipes.</p>`;
        console.error(error);
    }
}