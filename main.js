let flags = document.querySelector(".flags");
let toggleBtn = document.querySelector(".dl");
let body = document.querySelector("body");

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light");
  toggleBtn.textContent = body.classList.contains("light") ? "🌙" : "🔆";
});


let allData;

async function GetData() {
  try {
    let res = await fetch(
      "https://cdn.jsdelivr.net/npm/country-flag-emoji-json@2.0.0/dist/index.json"
    );
    let data = await res.json();
    renderData(data);
  } catch (error) {
    console.log(error);
  }
}

GetData();



function renderData(data) {
  data.map((card) => {
    let div = document.createElement(`div`)

    div.innerHTML = `<div class='card'>
    <img src='${card.image}'>
    <h4>${card.name}</h4> 
    </div>`

    flags.append(div)
  });
}

