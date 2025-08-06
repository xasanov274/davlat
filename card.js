let back = document.querySelector(".back")
let block = document.querySelector(".block")
let body = document.querySelector("body")
let toggleBtn = document.querySelector(".dl");


back.addEventListener("click", function () {
    window.location.href = "./index.html";
});

let cardData = JSON.parse(localStorage.getItem("bilol"));

console.log(cardData);

let div = document.createElement("div")

div.innerHTML = `

<h2>${cardData.name}</h2>
<img class="img" src=${cardData.image} alt="">
<p> Code:${cardData.code}</p> 
<p> Emoji:${cardData.emoji}</p> 
<p> Unicode:${cardData.unicode}</p> 
`;

block.append(div)

window.addEventListener("DOMContentLoaded", function () {
  let color = this.localStorage.getItem("color")
  toggleBtn.textContent = color.includes("light") ? "🌙" : "🔆";
  body.classList.add(color)
})



toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light");
  localStorage.setItem("color", body.classList)
  let color = localStorage.getItem("color")
  toggleBtn.textContent = color.includes("light") ? "🌙" : "🔆";
});
