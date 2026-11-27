function connect() {

var mealtitle=document.getElementById("mealbox").value;
var url=`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealtitle}`;

fetch(url)
.then(res => res.json())
.then(data => display(data));

}

function display(data) {
  console.log(data);

  var oldcontent=document.getElementById("showarea");
  oldcontent.textContent="";

  var total=data.meals.length;
  if(total>5) {total=5;}




for (var i=1; i<=total; i=i+1) {
  var newdiv=document.createElement("div");
  newdiv.innerHTML= `Meal title: <b>${data.meals[i-1].strMeal}</b> <br>
                     Category:${data.meals[i-1].strCategory} <br>
                     <img src="${data.meals[i-1].strMealThumb}"> `;
  newdiv.classList.add("innerstyle");
  oldcontent.appendChild(newdiv);                  
}

}