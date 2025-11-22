let ingredientDiv = document.getElementById("ingredientDiv");
let ingredient = document.getElementById("ingredient");

async function displayIngredientData() {
  loading.style.zIndex = "1000";
  document.getElementById("homeDiv").style.display = "none";

  let data = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
  );

  let res = await data.json();
  let result = res.meals;

  loading.style.zIndex = "-1";

  ingredient.innerHTML = "";
  for (let i = 0; i < result.length; i++) {
    if(i == 25) break;
    let areacont = document.createElement("div");
    let span = document.createElement("span");
    let h3Cont = document.createElement("h3");
    let para = document.createElement("p");

    areacont.setAttribute("class", "ingredientCont areacont p-2");
    span.innerHTML = `<i class="fa-solid fa-drumstick-bite"></i>`;

    areacont.addEventListener("click", () => {
      displayListOfIngredient(result[i].strIngredient);
    });

    h3Cont.innerText = `${result[i].strIngredient}`;
    para.innerText = `${result[i].strDescription.split(" ", 10).join(" ")}`;
    areacont.append(span);
    areacont.append(h3Cont);
    areacont.append(para);

    ingredient.append(areacont);
  }
}



async function displayListOfIngredient(ingredientName) {
  loading.style.zIndex = "1000";
  document.getElementById("categoryMealDiv").style.display = "inline-block";
  document.getElementById("categoryDiv").style.display = "none";
  document.getElementById("areaDiv").style.display = "none";
  document.getElementById("ingredientDiv").style.display = "none";

  let data = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredientName}`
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