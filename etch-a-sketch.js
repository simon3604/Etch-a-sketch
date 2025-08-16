let gridSize = 16;



makeGrid(gridSize);

function changeColor(element) {
  const cell = element.classList.add("colored");
  
}

const newBtn = document.querySelector("#newBtn");
newBtn.addEventListener("click", openForm);

const submit = document.querySelector("#submit");
submit.addEventListener("click", () => closeForm("submit"));

const cancel = document.querySelector("#cancel");
cancel.addEventListener("click", () => closeForm("cancel"));

function openForm() {
  document.querySelector("#form").style.display = "block";
  console.log("open")
}

function closeForm(action) {
  if (action === "submit") {
    const form = document.querySelector(".form-container");  
    form.addEventListener("submit", function(event){
      event.preventDefault();
    })
    const inputGridEl = document.getElementById("input");
  
    gridSize = inputGridEl.value;
    if (gridSize > 100) {
      alert("Not more then 100!");
    } else if (gridSize <= 100) {
      document.querySelector("#form").style.display = "none";
      makeGrid(gridSize);
    }

    document.getElementById("input").value = "";
  } 
}

function makeGrid(size) {
  const grid = document.querySelector(".grid");

  grid.innerHTML = "";

  for (let i = 0; i < size; i++) {
    const column = document.createElement("div");
    column.id = `column${i}`
    column.classList.add("column");

    for (let o = 0; o < size; o++) {
      const cell = document.createElement("div");
      cell.id = `cell${i}${o}`
      cell.classList.add("cell");
      column.appendChild(cell);
    }
    grid.appendChild(column);
  } 

  const cellsEl = document.querySelectorAll(".cell");
  cellsEl.forEach((cell) => {
    cell.addEventListener("mouseover", function(e) {
      
      const pick = e.target;
      changeColor(pick);
      
    });
  });
}
