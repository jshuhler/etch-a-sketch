// DECLARING VARIABLES
const gridContainer = document.querySelector(".grid-container");
const resizeBtn = document.getElementById('resize-grid-btn');
const clearBtn = document.getElementById('reset-canvas-btn');
const monoBtn = document.getElementById('monochrome-btn');
const rainbowBtn = document.getElementById('rainbow-btn');
let userInput;
let monoMode = true;
let rbgMode = false;


// CREATING INITITAL GRID
function makeGrid() {
    for (let row = 0; row < 16; row++) {
        const rowContainer = document.createElement("div");
        rowContainer.classList = "row-container";
        rowContainer.style.cssText = "display: flex; flex-direction: column; flex-grow: 1; border: black; border-width: 1px;";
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

// RESIZING GRID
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
    } else if (userInput === null) {
        alert("Ok then.");
    } else if (userInput > 100) {
        alert("Nope. Try again with a number between 1 and 100.");
    } else if (userInput < 1) {
        alert("Nope. Try again with a number between 1 and 100.");
    } else {
        while (gridContainer.firstChild) {
            gridContainer.removeChild(gridContainer.firstChild);
        }
        makeCustomGrid(userInput);
    }     
    // console.log(userInput);
    // return userInput;
})

// CLEARING THE CANVAS
clearBtn.addEventListener('click', () => {
    // gridDiv.style.cssText = "background-color: #dbdbdb;";
    alert("Under construction, check back soon.")
})

// MONOCHROME MODE
monoBtn.addEventListener('click', () => {
    // alert("Under construction, check back soon.")
    let monoMode = true;
    let rbgMode = false;
})

// RBG MODE
// Current thoughts: adding a true/false switch on the event listener so when the user clicks it it just changes the value and then adding an if statement for the makeGrid functions
rainbowBtn.addEventListener('click', () => {
    // alert("Under construction, check back soon.")
    let rbgMode = true;
    let monoMode = false;
})

makeGrid();

