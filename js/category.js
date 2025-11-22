let displayCategory = document.getElementById("category");
let displayCategoryMeals = document.getElementById("categoryMeal");

async function displayCategoryData() {
  loading.style.zIndex = "1000";
  document.getElementById("homeDiv").style.display = "none";

  let data = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );

  let res = await data.json();
  let result = res.categories;

  loading.style.zIndex = "-1";

  displayCategory.innerHTML = "";
  for (let i = 0; i < result.length; i++) {
    let cardCont = document.createElement("div");
    let img = document.createElement("div");
    let content = document.createElement("div");
    let h3Cont = document.createElement("h3");
    let image = document.createElement("img");
    let par = document.createElement("p");

    cardCont.setAttribute("class", "cardCont rounded-3 overflow-hidden");
    img.setAttribute("class", "img");
    content.setAttribute("class", "content");

    cardCont.addEventListener("click" , () => {
      displayListOfCategory(result[i].strCategory)
    })

    img.append(image);
    content.append(h3Cont);
    content.append(par);

    image.src = `${result[i].strCategoryThumb}`;
    h3Cont.innerText = `${result[i].strCategory}`;
    par.innerText = `${result[i].strCategoryDescription
      .split(" ", 15)
      .join(" ")}`;

    cardCont.append(img);
    cardCont.append(content);

    displayCategory.append(cardCont);
  }
}

async function displayListOfCategory(categoryName) {
  loading.style.zIndex = "1000";
  document.getElementById("categoryMealDiv").style.display = "inline-block";
  document.getElementById("categoryDiv").style.display = "none";

  let data = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`
  );

  let res = await data.json();
  let result = res.meals;

  loading.style.zIndex = "-1";
  
  displayCategoryMeals.innerHTML = "";
  for (let i = 0; i < result.length; i++) {
    if(i == 20) break;
    let cardCont = document.createElement("div");
    let img = document.createElement("div");
    let content = document.createElement("div");
    let h3Cont = document.createElement("h3");
    let image = document.createElement("img");

    cardCont.setAttribute("class", "cardCont rounded-3 overflow-hidden");
    img.setAttribute("class", "img");
    content.setAttribute("class", "content");

    cardCont.addEventListener("click" , () => {
      displayDetails(result[i].idMeal);
    })

    img.append(image);
    content.append(h3Cont);

    image.src = `${result[i].strMealThumb}`;
    h3Cont.innerText = `${result[i].strMeal}`;

    cardCont.append(img);
    cardCont.append(content);

    displayCategoryMeals.append(cardCont);
  }
}
