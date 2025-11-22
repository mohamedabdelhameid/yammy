let areaDiv = document.getElementById("areaDiv");
let area = document.getElementById("area");

async function displayAreaData() {
  loading.style.zIndex = "1000";
  document.getElementById("homeDiv").style.display = "none";

  let data = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
  );

  let res = await data.json();
  let result = res.meals;

  loading.style.zIndex = "-1";

  area.innerHTML = "";
  for (let i = 0; i < result.length; i++) {
    let areacont = document.createElement("div");
    let span = document.createElement("span");
    let h3Cont = document.createElement("h3");

    areacont.setAttribute("class", "areacont");
    span.innerHTML = `<i class="fa-solid fa-house-chimney"></i>`;

    areacont.addEventListener("click" , () => {
      displayListOfAre(result[i].strArea)
    })

    h3Cont.innerText = `${result[i].strArea}`;
    h3Cont.setAttribute("class", "text-warning mt-2");
    areacont.append(span);
    areacont.append(h3Cont);

    area.append(areacont);
  }
}

async function displayListOfAre(areaName) {
  loading.style.zIndex = "1000";
  document.getElementById("categoryMealDiv").style.display = "inline-block";
  document.getElementById("categoryDiv").style.display = "none";
  document.getElementById("areaDiv").style.display = "none";

  let data = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`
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