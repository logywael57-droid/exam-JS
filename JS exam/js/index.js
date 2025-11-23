//  GLOBAL 
let rowData = document.getElementById("rowData");
let searchContainer = document.getElementById("searchContainer");
let submitBtn;

// touched states
let nameInputTouched = false,
    emailInputTouched = false,
    phoneInputTouched = false,
    ageInputTouched = false,
    passwordInputTouched = false,
    repasswordInputTouched = false;

//  LOADING ON PAGE LOAD 
window.onload = async () => {
    const loader = document.querySelector(".loading-screen");
    loader.classList.add("show");
    try {
        await searchByName("a");
    } catch {
        rowData.innerHTML = `<p class="text-center text-white">No meals found!</p>`;
    } finally {
        loader.classList.remove("show");
    }
};

// SIDE NAV 
function openSideNav() {
    const nav = document.querySelector(".side-nav-menu");
    nav.style.left = "0";
    const icon = document.querySelector(".open-close-icon");
    icon.classList.replace("fa-align-justify", "fa-x");
    document.querySelectorAll(".links li").forEach((li, i) => {
        li.style.transition = `transform 0.3s ease ${(i + 1) * 0.1}s, opacity 0.3s ease ${(i + 1) * 0.1}s`;
        li.style.transform = "translateY(0)";
        li.style.opacity = "1";
    });
}

function closeSideNav() {
    const boxWidth = document.querySelector(".nav-tab").offsetWidth;
    document.querySelector(".side-nav-menu").style.left = `-${boxWidth}px`;
    const icon = document.querySelector(".open-close-icon");
    icon.classList.replace("fa-x", "fa-align-justify");
    const links = document.querySelectorAll(".links li");
    links.forEach((li, i) => {
        li.style.transition = `transform 0.3s ease ${(links.length - i) * 0.1}s, opacity 0.3s ease ${(links.length - i) * 0.1}s`;
        li.style.transform = "translateY(300px)";
        li.style.opacity = "0";
    });
}
closeSideNav();
document.querySelector(".open-close-icon").addEventListener("click", () => {
    const nav = document.querySelector(".side-nav-menu");
    nav.style.left === "0px" ? closeSideNav() : openSideNav();
});

//  FETCH HELPER 
async function fetchJSON(url) {
    try {
        const res = await fetch(url);
        return await res.json();
    } catch {
        return null;
    }
}

//  DISPLAY MEALS 
function displayMeals(arr) {
    if (!arr || arr.length === 0) {
        rowData.innerHTML = `<p class="text-center text-white">No meals found!</p>`;
        return;
    }
    rowData.innerHTML = arr
        .map(
            (meal) => `
        <div class="col-md-3">
            <div onclick="getMealDetails('${meal.idMeal}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
                <img class="w-100" src="${meal.strMealThumb}" alt="">
                <div class="meal-layer position-absolute d-flex align-items-center text-black p-2">
                    <h3>${meal.strMeal}</h3>
                </div>
            </div>
        </div>
    `
        )
        .join("");
}

//  CATEGORY / AREA / INGREDIENTS 
async function getCategories() {
    rowData.innerHTML = "";
    showInnerLoader(true);
    searchContainer.innerHTML = "";
    let data = await fetchJSON("https://www.themealdb.com/api/json/v1/1/categories.php");
    displayCategories(data?.categories || []);
    showInnerLoader(false);
}

function displayCategories(arr) {
    if (!arr || arr.length === 0) {
        rowData.innerHTML = `<p class="text-center text-white">No categories found!</p>`;
        return;
    }
    rowData.innerHTML = arr
        .map(
            (cat) => `
        <div class="col-md-3">
            <div onclick="getCategoryMeals('${cat.strCategory}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
                <img class="w-100" src="${cat.strCategoryThumb}" alt="">
                <div class="meal-layer position-absolute text-center text-black p-2">
                    <h3>${cat.strCategory}</h3>
                    <p>${cat.strCategoryDescription?.split(" ").slice(0, 20).join(" ")}</p>
                </div>
            </div>
        </div>
    `
        )
        .join("");
}

async function getArea() {
    rowData.innerHTML = "";
    showInnerLoader(true);
    searchContainer.innerHTML = "";
    let data = await fetchJSON("https://www.themealdb.com/api/json/v1/1/list.php?a=list");
    displayArea(data?.meals || []);
    showInnerLoader(false);
}

function displayArea(arr) {
    if (!arr || arr.length === 0) {
        rowData.innerHTML = `<p class="text-center text-white">No areas found!</p>`;
        return;
    }
    rowData.innerHTML = arr
        .map(
            (area) => `
        <div class="col-md-3">
            <div onclick="getAreaMeals('${area.strArea}')" class="rounded-2 text-center cursor-pointer">
                <i class="fa-solid fa-house-laptop fa-4x"></i>
                <h3>${area.strArea}</h3>
            </div>
        </div>
    `
        )
        .join("");
}

async function getIngredients() {
    rowData.innerHTML = "";
    showInnerLoader(true);
    searchContainer.innerHTML = "";
    let data = await fetchJSON("https://www.themealdb.com/api/json/v1/1/list.php?i=list");
    displayIngredients(data?.meals?.slice(0, 20) || []);
    showInnerLoader(false);
}

function displayIngredients(arr) {
    if (!arr || arr.length === 0) {
        rowData.innerHTML = `<p class="text-center text-white">No ingredients found!</p>`;
        return;
    }
    rowData.innerHTML = arr
        .map(
            (ing) => `
        <div class="col-md-3">
            <div onclick="getIngredientsMeals('${ing.strIngredient}')" class="rounded-2 text-center cursor-pointer">
                <i class="fa-solid fa-drumstick-bite fa-4x"></i>
                <h3>${ing.strIngredient}</h3>
                <p>${ing.strDescription?.split(" ").slice(0, 20).join(" ") || ""}</p>
            </div>
        </div>
    `
        )
        .join("");
}

// FETCH MEALS 
async function getCategoryMeals(category) {
    rowData.innerHTML = "";
    showInnerLoader(true);
    let data = await fetchJSON(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
    displayMeals(data?.meals?.slice(0, 20) || []);
    showInnerLoader(false);
}

async function getAreaMeals(area) {
    rowData.innerHTML = "";
    showInnerLoader(true);
    let data = await fetchJSON(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    displayMeals(data?.meals?.slice(0, 20) || []);
    showInnerLoader(false);
}

async function getIngredientsMeals(ing) {
    rowData.innerHTML = "";
    showInnerLoader(true);
    let data = await fetchJSON(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing}`);
    displayMeals(data?.meals?.slice(0, 20) || []);
    showInnerLoader(false);
}

//  MEAL DETAILS 
async function getMealDetails(mealID) {
    closeSideNav();
    rowData.innerHTML = "";
    showInnerLoader(true);
    searchContainer.innerHTML = "";
    let data = await fetchJSON(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`);
    displayMealDetails(data?.meals?.[0]);
    showInnerLoader(false);
}

function displayMealDetails(meal) {
    if (!meal) {
        rowData.innerHTML = `<p class="text-center text-white">Meal details not found!</p>`;
        return;
    }

    let ingredients = "";
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`])
            ingredients += `<li class="alert alert-info m-2 p-1">${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`;
    }

    let tagsHTML = (meal.strTags?.split(",") || []).map((t) => `<li class="alert alert-danger m-2 p-1">${t}</li>`).join("");

    rowData.innerHTML = `
        <div class="col-md-4">
            <img class="w-100 rounded-3" src="${meal.strMealThumb}">
            <h2>${meal.strMeal}</h2>
        </div>
        <div class="col-md-8">
            <h2>Instructions</h2>
            <p>${meal.strInstructions}</p>
            <h3><span class="fw-bolder">Area :</span> ${meal.strArea}</h3>
            <h3><span class="fw-bolder">Category :</span> ${meal.strCategory}</h3>
            <h3>Recipes :</h3>
            <ul class="list-unstyled d-flex g-3 flex-wrap">${ingredients}</ul>
            <h3>Tags :</h3>
            <ul class="list-unstyled d-flex g-3 flex-wrap">${tagsHTML}</ul>
            <a target="_blank" href="${meal.strSource}" class="btn btn-success">Source</a> 
            <a target="_blank" href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
        </div>
    `;
}

//  SEARCH 
function showSearchInputs() {
    searchContainer.innerHTML = `
        <div class="row py-4">
            <div class="col-md-6">
                <input onkeyup="searchByName(this.value)" class="form-control bg-transparent text-white" type="text" placeholder="Search By Name">
            </div>
            <div class="col-md-6">
                <input onkeyup="searchByFLetter(this.value)" maxlength="1" class="form-control bg-transparent text-white" type="text" placeholder="Search By First Letter">
            </div>
        </div>`;
    rowData.innerHTML = "";
}

async function searchByName(term) {
    closeSideNav();
    rowData.innerHTML = "";
    showInnerLoader(true);
    let data = await fetchJSON(`https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`);
    displayMeals(data?.meals || []);
    showInnerLoader(false);
}

async function searchByFLetter(term) {
    closeSideNav();
    rowData.innerHTML = "";
    showInnerLoader(true);
    if (term === "") term = "a";
    let data = await fetchJSON(`https://www.themealdb.com/api/json/v1/1/search.php?f=${term}`);
    displayMeals(data?.meals || []);
    showInnerLoader(false);
}

// INNER LOADER 
function showInnerLoader(show) {
    const loader = document.querySelector(".inner-loading-screen");
    if (loader) {
        show ? loader.classList.add("show") : loader.classList.remove("show");
    }
}

//  CONTACT FORM 
function showContacts() {
    closeSideNav();
    searchContainer.innerHTML = "";
    rowData.innerHTML = `
        <div class="contact min-vh-100 d-flex justify-content-center align-items-center">
            <div class="container w-75 text-center">
                <div class="row g-4">
                    <div class="col-md-6">
                        <input id="nameInput" onkeyup="inputsValidation()" type="text" class="form-control" placeholder="Enter Your Name">
                        <div id="nameAlert" class="alert alert-danger w-100 mt-2 d-none">Special characters and numbers not allowed</div>
                    </div>
                    <div class="col-md-6">
                        <input id="emailInput" onkeyup="inputsValidation()" type="email" class="form-control" placeholder="Enter Your Email">
                        <div id="emailAlert" class="alert alert-danger w-100 mt-2 d-none">Email not valid *example@yyy.zzz</div>
                    </div>
                    <div class="col-md-6">
                        <input id="phoneInput" onkeyup="inputsValidation()" type="text" class="form-control" placeholder="Enter Your Phone">
                        <div id="phoneAlert" class="alert alert-danger w-100 mt-2 d-none">Enter valid Phone Number</div>
                    </div>
                    <div class="col-md-6">
                        <input id="ageInput" onkeyup="inputsValidation()" type="number" class="form-control" placeholder="Enter Your Age">
                        <div id="ageAlert" class="alert alert-danger w-100 mt-2 d-none">Enter valid age (1-200)</div>
                    </div>
                    <div class="col-md-6">
                        <input id="passwordInput" onkeyup="inputsValidation()" type="password" class="form-control" placeholder="Enter Your Password">
                        <div id="passwordAlert" class="alert alert-danger w-100 mt-2 d-none">Enter valid password (Minimum 8 chars, at least 1 letter & 1 number)</div>
                    </div>
                    <div class="col-md-6">
                        <input id="repasswordInput" onkeyup="inputsValidation()" type="password" class="form-control" placeholder="Repassword">
                        <div id="repasswordAlert" class="alert alert-danger w-100 mt-2 d-none">Passwords must match</div>
                    </div>
                </div>
                <button id="submitBtn" disabled class="btn btn-outline-danger px-2 mt-3">Submit</button>
            </div>
        </div>
    `;

    submitBtn = document.getElementById("submitBtn");

    document.getElementById("nameInput").addEventListener("focus", () => (nameInputTouched = true));
    document.getElementById("emailInput").addEventListener("focus", () => (emailInputTouched = true));
    document.getElementById("phoneInput").addEventListener("focus", () => (phoneInputTouched = true));
    document.getElementById("ageInput").addEventListener("focus", () => (ageInputTouched = true));
    document.getElementById("passwordInput").addEventListener("focus", () => (passwordInputTouched = true));
    document.getElementById("repasswordInput").addEventListener("focus", () => (repasswordInputTouched = true));
}

//  FORM VALIDATION 
function nameValidation() {
    return /^[a-zA-Z ]+$/.test(document.getElementById("nameInput").value);
}
function emailValidation() {
    return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(document.getElementById("emailInput").value);
}
function phoneValidation() {
    return /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(document.getElementById("phoneInput").value);
}
function ageValidation() {
    return /^(0?[1-9]|[1-9][0-9]|1[0-9][0-9]|200)$/.test(document.getElementById("ageInput").value);
}
function passwordValidation() {
    return /^(?=.*\d)(?=.*[a-z])[0-9a-zA-Z]{8,}$/.test(document.getElementById("passwordInput").value);
}
function repasswordValidation() {
    return document.getElementById("repasswordInput").value === document.getElementById("passwordInput").value;
}

function inputsValidation() {
    const validations = [
        { touched: nameInputTouched, validate: nameValidation, alertId: "nameAlert" },
        { touched: emailInputTouched, validate: emailValidation, alertId: "emailAlert" },
        { touched: phoneInputTouched, validate: phoneValidation, alertId: "phoneAlert" },
        { touched: ageInputTouched, validate: ageValidation, alertId: "ageAlert" },
        { touched: passwordInputTouched, validate: passwordValidation, alertId: "passwordAlert" },
        { touched: repasswordInputTouched, validate: repasswordValidation, alertId: "repasswordAlert" }
    ];

    validations.forEach(({ touched, validate, alertId }) => {
        if (touched) {
            const alertEl = document.getElementById(alertId);
            validate()
                ? alertEl.classList.replace("d-block", "d-none")
                : alertEl.classList.replace("d-none", "d-block");
        }
    });

    const allValid =
        nameValidation() &&
        emailValidation() &&
        phoneValidation() &&
        ageValidation() &&
        passwordValidation() &&
        repasswordValidation();

    allValid ? submitBtn.removeAttribute("disabled") : submitBtn.setAttribute("disabled", true);
}
