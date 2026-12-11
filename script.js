
var allMeals = [];

// Search Meals
function connect() {

    var searchTerm = document.getElementById("searchBox").value.trim();
    var resultCount = document.getElementById("resultCount").value;

    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    if (searchTerm == "") {
        alert("Please enter a meal name!");
        return;
    }

    if (resultCount == "" || Number(resultCount) < 1 || !Number.isInteger(Number(resultCount))) {
        alert("Please enter a valid whole number of results!");
        return;
    }

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`;

    fetch(url)
    .then(res => res.json())
    .then(data => {

        allMeals = data.meals;

        if (allMeals == null) {
            oldContent.textContent = "No meals found!";
        }
        else {
            display(data, resultCount);
        }

    })
    .catch(error => {
        oldContent.textContent = "Something went wrong!";
    });

}


// Display Selected Number of Meals
function display(data, resultCount) {

    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    var limit = Number(resultCount);

    for (var i = 0; i < limit && i < data.meals.length; i++) {

        var newDiv = document.createElement("div");

        // Bootstrap grid: 2 cards on medium screens and 3 on large screens
        newDiv.classList.add("col-md-6", "col-lg-4");

        newDiv.innerHTML = `
            <div class="innerStyle">

                <h3>${data.meals[i].strMeal}</h3>

                <div class="mealInfo">
                    <p>Meal ID: ${data.meals[i].idMeal}</p>
                    <p>Meal Title: <b>${data.meals[i].strMeal}</b></p>
                </div>

                <img src="${data.meals[i].strMealThumb}" alt="${data.meals[i].strMeal}">

                <br>

                <b>Cooking Instructions:</b>

                <p>${data.meals[i].strInstructions}</p>

            </div>
        `;

        oldContent.appendChild(newDiv);

    }

    // Show All button appears when more meals are available
    if (data.meals.length > limit) {

        var buttonDiv = document.createElement("div");
        buttonDiv.classList.add("col-12", "text-center");

        var showButton = document.createElement("button");

        // Bootstrap button styling
        showButton.classList.add("btn", "btn-warning", "mt-3");

        showButton.textContent = "SHOW ALL";

        showButton.onclick = function() {
            displayAll();
        };

        buttonDiv.appendChild(showButton);
        oldContent.appendChild(buttonDiv);

    }

}


// Display All Meals
function displayAll() {

    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    for (var i = 0; i < allMeals.length; i++) {

        var newDiv = document.createElement("div");

        // Bootstrap grid: Responsive meal card layout
        newDiv.classList.add("col-md-6", "col-lg-4");

        newDiv.innerHTML = `
            <div class="innerStyle">

                <h3>${allMeals[i].strMeal}</h3>

                <div class="mealInfo">
                    <p>Meal ID: ${allMeals[i].idMeal}</p>
                    <p>Meal Title: <b>${allMeals[i].strMeal}</b></p>
                </div>

                <img src="${allMeals[i].strMealThumb}" alt="${allMeals[i].strMeal}">

                <br>

                <b>Cooking Instructions:</b>

                <p>${allMeals[i].strInstructions}</p>

            </div>
        `;

        oldContent.appendChild(newDiv);

    }

}
