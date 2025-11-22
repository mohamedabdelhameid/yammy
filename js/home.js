let displayHome = document.getElementById("home");
let loading = document.getElementById("loading");

async function displayData() {
  loading.style.zIndex = "1000";


  let data = await fetch(
    "https://www.themealdb.com/api/json/v1/1/search.php?s="
  );

  let res = await data.json();
  let result = res.meals;

  loading.style.zIndex = "-1";

  displayHome.innerHTML = "";

  for (let i = 0; i < result.length; i++) {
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

    displayHome.append(cardCont);
  }
}

displayData();