let searchByName = document.getElementById("searchByName");
let searchByFirstLetter = document.getElementById("searchByFirstLetter");
let displaySearch = document.getElementById("searchContent");

let result = [];

async function searchByNameData() {
  if (
    searchByName.value.trim() != "" ||
    searchByFirstLetter.value.trim() != ""
  ) {
    loading.style.zIndex = "1000";

    let data = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchByName.value}`
    );

    let res = await data.json();

    result = res.meals;

    loading.style.zIndex = "-1";

  } else {
    result = [];
  }
}

async function displaySearchByNameData() {
  await searchByNameData();

  displaySearch.innerHTML = "";

  for (let i = 0; i < result.length; i++) {
    let cardCont = document.createElement("div");
    let img = document.createElement("div");
    let content = document.createElement("div");
    let h3Cont = document.createElement("h3");
    let image = document.createElement("img");

    cardCont.setAttribute("class", "cardCont rounded-3 overflow-hidden");
    img.setAttribute("class", "img");
    content.setAttribute("class", "content");

    cardCont.addEventListener("click", () => {
      displayDetails(result[i].idMeal);
    });

    img.append(image);
    content.append(h3Cont);

    image.src = `${result[i].strMealThumb}`;
    h3Cont.innerText = `${result[i].strMeal}`;

    cardCont.append(img);
    cardCont.append(content);

    displaySearch.append(cardCont);
  }
}

searchByName.onkeyup = () => {
  displaySearchByNameData();
};

// SEARCH BY FIRST LETTER
async function searchByFirstLetterData() {
  if (
    searchByName.value.trim() != "" ||
    searchByFirstLetter.value.trim() != ""
  ) {
    loading.style.zIndex = "1000";

    let data = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${searchByFirstLetter.value}`
    );

    let res = await data.json();

    result = res.meals;

    loading.style.zIndex = "-1";

  } else {
    result = [];
  }
}

async function displaySearchByFirstLetterData() {
  await searchByFirstLetterData();

  displaySearch.innerHTML = "";

  for (let i = 0; i < result.length; i++) {
    let cardCont = document.createElement("div");
    let img = document.createElement("div");
    let content = document.createElement("div");
    let h3Cont = document.createElement("h3");
    let image = document.createElement("img");

    cardCont.setAttribute("class", "cardCont rounded-3 overflow-hidden");
    img.setAttribute("class", "img");
    content.setAttribute("class", "content");

    cardCont.addEventListener("click", () => {
      displayDetails(result[i].idMeal);
    });

    img.append(image);
    content.append(h3Cont);

    image.src = `${result[i].strMealThumb}`;
    h3Cont.innerText = `${result[i].strMeal}`;

    cardCont.append(img);
    cardCont.append(content);

    displaySearch.append(cardCont);
  }
}

searchByFirstLetter.onkeyup = () => {
  displaySearchByFirstLetterData();
};
