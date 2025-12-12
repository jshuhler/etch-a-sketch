// DECLARING VARIABLES
const gridContainer = document.querySelector(".grid-container");
const resizeBtn = document.getElementById('resize-grid-btn');

let userInput;

// CREATING INITITAL GRID
function makeGrid() {
    for (let row = 0; row < 16; row++) {
        const rowContainer = document.createElement("div");
        rowContainer.classList = "row-container";
        rowContainer.style.cssText = "display: flex; flex-direction: column; flex-grow: 1;";
        gridContainer.appendChild(rowContainer);
        for (let col = 0; col < 16; col++) {
            const gridDiv = document.createElement("div");
            gridDiv.classList = "grid-square";
            gridDiv.style.cssText = "display: flex; flex-grow: 1; height: auto; background-color: #dbdbdb;";
            rowContainer.appendChild(gridDiv);
            gridDiv.addEventListener('mouseenter', () => {
                gridDiv.style.backgroundColor = "black";
            })
        }
    } 
}

// // RESIZING GRID
function makeCustomGrid(userInput){
    for (let row = 0; row < userInput; row++) {
        const rowContainer = document.createElement("div");
        rowContainer.classList = "row-container";
        rowContainer.style.cssText = "display: flex; flex-direction: column; flex-grow: 1;";
        gridContainer.appendChild(rowContainer);
        for (let col = 0; col < userInput; col++) {
            const gridDiv = document.createElement("div");
            gridDiv.classList = "grid-square";
            gridDiv.style.cssText = "display: flex; flex-grow: 1; height: auto; background-color: #dbdbdb;";
            rowContainer.appendChild(gridDiv);
            gridDiv.addEventListener('mouseenter', () => {
                gridDiv.style.backgroundColor = "black";
            })
        }
    }  
}

resizeBtn.addEventListener('click', () => {
    console.log("resizeBtn click");
    userInput = prompt('What canvas dimensions would you like? Enter a number between 1 and 100.');
    if (userInput === "") {
        alert("Please choose a canvas size.");
    } else if (userInput > 100) {
        alert("Nope. Enter a number between 1 and 100.");
    } else if (userInput < 1) {
        alert("Nope. Enter a number between 1 and 100.");
    // } else if (userInput) { //need to figure out how to make sure the user doesn't enter letters
    //     alert("Nope. Enter a number between 1 and 100.");
    } else {
        while (gridContainer.firstChild) {
            gridContainer.removeChild(gridContainer.firstChild);
        }
        makeCustomGrid(userInput);
    }     
    console.log(userInput);
    return userInput;
})

makeGrid();

