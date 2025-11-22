let bars = document.getElementById("bars");
let topbar = document.getElementById("topbar");
let centerbar = document.getElementById("centerbar");
let bottombar = document.getElementById("bottombar");
let sidebarContent = document.getElementById("sidebarContent");
let btns = document.querySelectorAll(".routes button");

bars.onclick = () => {
  if (sidebarContent.style.width == "200px") {
    topbar.style.transform = "rotate(0deg) translate(0)";
    centerbar.style.opacity = "1";
    bottombar.style.transform = "rotate(0) translateY(0)";

    btns.forEach((btn) => {
      btn.style.transform = "translate(8px , 15px)";
      btn.style.opacity = "0";
    });

    sidebarContent.style.transition = "all 0.8s";
    sidebarContent.style.width = "0px";
    sidebarContent.style.opacity = "0";
  } else {
    topbar.style.transform = "rotate(45deg) translate(-6px)";
    centerbar.style.opacity = "0";
    bottombar.style.transform = "rotate(-45deg) translate(12px , -19px)";

    btns.forEach((btn) => {
      btn.style.opacity = "1";
      btn.style.transform = "translate(0px)";
    });

    sidebarContent.style.transition = "all 0.8s";
    sidebarContent.style.width = "200px";
    sidebarContent.style.opacity = "1";
  }
};

document.getElementById("searchBtn").onclick = () => {
  document.getElementById("searchDiv").style.display = "inline-block";
  document.getElementById("categoryDiv").style.display = "none";
  document.getElementById("categoryMealDiv").style.display = "none";
  document.getElementById("contactDiv").style.display = "none";
  document.getElementById("areaDiv").style.display = "none";
  document.getElementById("ingredientDiv").style.display = "none";
};
document.getElementById("categoryBtn").onclick = () => {
  document.getElementById("categoryDiv").style.display = "inline-block";
  document.getElementById("searchDiv").style.display = "none";
  document.getElementById("categoryMealDiv").style.display = "none";
  document.getElementById("contactDiv").style.display = "none";
  document.getElementById("areaDiv").style.display = "none";
  document.getElementById("ingredientDiv").style.display = "none";
  displayCategoryData();
};
document.getElementById("areaBtn").onclick = () => {
  document.getElementById("areaDiv").style.display = "inline-block";
  document.getElementById("searchDiv").style.display = "none";
  document.getElementById("categoryDiv").style.display = "none";
  document.getElementById("categoryMealDiv").style.display = "none";
  document.getElementById("contactDiv").style.display = "none";
  document.getElementById("ingredientDiv").style.display = "none";
  displayAreaData();
};
document.getElementById("ingredientBtn").onclick = () => {
  document.getElementById("ingredientDiv").style.display = "inline-block";
  document.getElementById("searchDiv").style.display = "none";
  document.getElementById("categoryDiv").style.display = "none";
  document.getElementById("categoryMealDiv").style.display = "none";
  document.getElementById("contactDiv").style.display = "none";
  document.getElementById("areaDiv").style.display = "none";
  displayIngredientData();
};
document.getElementById("contactBtn").onclick = () => {
  document.getElementById("contactDiv").style.display = "inline-block";
  document.getElementById("searchDiv").style.display = "none";
  document.getElementById("categoryDiv").style.display = "none";
  document.getElementById("categoryMealDiv").style.display = "none";
  document.getElementById("areaDiv").style.display = "none";
  document.getElementById("ingredientDiv").style.display = "none";
};

document.getElementById("imgLogo").onclick = () => {
  location.reload();
};
