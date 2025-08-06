let flags = document.querySelector(".flags");
let toggleBtn = document.querySelector(".dl");
let body = document.querySelector("body");
let input = document.querySelector("input");
let letterSelect = document.querySelector("#az")


window.addEventListener("DOMContentLoaded", function () {
  let color = this.localStorage.getItem("color")
  toggleBtn.textContent = color.includes('light') ?  "🌙" : "🔆";
  body.classList.add(color)
})

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light");
  localStorage.setItem("color", body.classList)
  let color = localStorage.getItem("color")
  toggleBtn.textContent = color.includes("light") ? "🌙" : "🔆";
});


let allData;

async function GetData() {
  try {
    let res = await fetch(
      "https://cdn.jsdelivr.net/npm/country-flag-emoji-json@2.0.0/dist/index.json"
    );
    let data = await res.json();
    renderData(data);

    input.addEventListener("input", function (e) {
      e.preventDefault();
      let searched = data.filter((card) =>
        card.name
          .toLowerCase()
          .trim("")
          .includes(input.value.toLowerCase().trim(""))
      );

      if (searched.length == 0) {
        flags.innerHTML = `<h1>Country not found</h1>`;
      } else {
        flags.innerHTML = null;
        renderData(searched);
      }
    });

    function sortZA() {
      let sorted = data.sort((a, b) => b.name.localeCompare(a.name))
      flags.innerHTML = null;
      renderData(sorted) 
    }

     function sortAZ() {
      let sorted = data.sort((a, b) => a.name.localeCompare(b.name))
      flags.innerHTML = null;
      renderData(sorted)
    }



    letterSelect.addEventListener("change", function (e) {
      e.preventDefault()
      console.log(e.target.value);

      if (e.target.value === "A-Z") {
        sortAZ()
      } else if (e.target.value === "Z-A") {
        sortZA()
      }
      

    })

  } catch (error) {
    console.log(error);
  }
}

GetData();



function renderData(data) {
  data.map((card) => {
    let div = document.createElement(`div`);

    div.addEventListener("click", function () {
      window.location.href = "./card.html";
      localStorage.setItem("bilol", JSON.stringify(card));
    })

    div.innerHTML = `<div class='card'>
    <img src='${card.image}'>
    <h4>${card.name}</h4> 
    </div>`;

    flags.append(div);
  });
}

