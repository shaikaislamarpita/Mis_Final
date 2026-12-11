
var allMeals = [];

function connect() {

    var searchTerm = document.getElementById("searchBox").value;
    var resultCount = document.getElementById("resultCount").value;

    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    if (searchTerm == "") {
        alert("Please enter a meal name!");
        return;
    }

    if (resultCount == "" || Number(resultCount) < 1) {
        alert("Please enter a valid number of results!");
        return;
    }

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;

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


function display(data, resultCount) {

    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    var limit = Number(resultCount);

    for (var i = 0; i < limit && i < data.meals.length; i++) {

        var newDiv = document.createElement("div");

        newDiv.classList.add("innerStyle");

        newDiv.innerHTML = `
            <h3>${data.meals[i].strMeal}</h3>

            Meal ID: ${data.meals[i].idMeal}
            <br><br>

            Meal Title: <b>${data.meals[i].strMeal}</b>
            <br><br>

            <img src="${data.meals[i].strMealThumb}">
            <br><br>

            <b>Cooking Instructions:</b>
            <p>${data.meals[i].strInstructions}</p>
        `;

        oldContent.appendChild(newDiv);

    }

    if (data.meals.length > limit) {

        var showButton = document.createElement("button");

        showButton.textContent = "SHOW ALL";

        showButton.onclick = function() {
            displayAll();
        };

        oldContent.appendChild(showButton);

    }

}


function displayAll() {

    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    for (var i = 0; i < allMeals.length; i++) {

        var newDiv = document.createElement("div");

        newDiv.classList.add("innerStyle");

        newDiv.innerHTML = `
            <h3>${allMeals[i].strMeal}</h3>

            Meal ID: ${allMeals[i].idMeal}
            <br><br>

            Meal Title: <b>${allMeals[i].strMeal}</b>
            <br><br>

            <img src="${allMeals[i].strMealThumb}">
            <br><br>

            <b>Cooking Instructions:</b>
            <p>${allMeals[i].strInstructions}</p>
        `;

        oldContent.appendChild(newDiv);

    }

}
