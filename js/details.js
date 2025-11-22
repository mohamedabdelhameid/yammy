let details = document.getElementById("details");

async function displayDetails(id) {
  console.log(id);

  loading.style.zIndex = "1000";
  document.getElementById("detailDiv").style.display = "inline-block";
  document.getElementById("homeDiv").style.display = "none";
  document.getElementById("searchDiv").style.display = "none";
  document.getElementById("categoryMealDiv").style.display = "none";
  details.innerHTML = "";

  let data = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
  let res = await data.json();
  let result = res.meals[0];

  console.log(result);

  loading.style.zIndex = "-1";

  details.innerHTML = `
    <div class="imgAndTitle">
      <img src=${result.strMealThumb} alt="image details" width="300px">
      <h3>${result.strMeal}</h3>
    </div>
    <div class="detailsData">
      <h3>Instructions</h3>
      <p>${result.strInstructions}</p>
      <h3>Area : <span>${result.strArea}</span></h3>
      <h3>Category : <span>${result.strCategory}</span></h3>
      <h3>Recipes : </h3>
      <div class="recipes" id="recipes"></div>
      <h3>Tags :</h3>
      <div class="btns">
        <button class="btn btn-success px-3 py-1"><a href=${result.strSource}>Source</a></button>
        <button class="btn btn-danger px-3 py-1"><a href=${result.strYoutube}>Youtube</a></button>
      </div>
    </div>
  `;

  for (let i = 1; i < 20; i++) {
    if (result[`strIngredient${i}`] != "") {
      document.getElementById("recipes").innerHTML += `
        <p>${result[`strMeasure${i}`]} ${result[`strIngredient${i}`]}</p>
      `;
    }
  }
}
