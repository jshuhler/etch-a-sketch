// DECLARING VARIABLES
const gridContainer = document.querySelector(".grid-container");
const resizeBtn = document.getElementById('resize-grid-btn');
const clearBtn = document.getElementById('reset-canvas-btn');
const monoBtn = document.getElementById('monochrome-btn');
const rbgBtn = document.getElementById('rainbow-btn');
const eraseBtn = document.getElementById('eraser-btn');
let userInput;
let mouseDown = false;
let monoMode = true;
let rgbMode = false;
let eraseMode = false;

// CHECKING FOR MOUSEDOWN
document.addEventListener('mousedown', (e) => {
    e.preventDefault();
    mouseDown = true;
    console.log(mouseDown);
    return mouseDown;
})

document.addEventListener('mouseup', () => {
    mouseDown = false;
    return mouseDown;
})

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
});

// GENERATING RANDOM COLOR
function randomColor() {
    let randRGB = Math.floor(Math.random() * 256);
    return randRGB
}

// SETTING THE DRAW COLOR & DRAWING
gridContainer.addEventListener('mouseover', (e) => {
    if (e.target.matches('.grid-square') && monoMode === true && mouseDown === true) {
        e.target.style.backgroundColor = "black";
    } else if (e.target.matches('.grid-square') && rgbMode === true && mouseDown === true) {
        e.target.style.backgroundColor = `rgb(${randomColor()} ${randomColor()} ${randomColor()})`;
    } else if (e.target.matches('.grid-square') && eraseMode === true && mouseDown === true) {
        e.target.style.backgroundColor = "#dbdbdb";
    }
})

// CLEARING THE CANVAS
clearBtn.addEventListener('click', () => {
    if (userInput === undefined) {
        while (gridContainer.firstChild) {
            gridContainer.removeChild(gridContainer.firstChild);
        }
        makeGrid();
    } else {
        while (gridContainer.firstChild) {
            gridContainer.removeChild(gridContainer.firstChild);
        }
        makeCustomGrid(userInput);
    }
})

// MONOCHROME MODE
monoBtn.addEventListener('click', () => {
    monoMode = true;
    rgbMode = false;
    eraseMode = false;
    console.log("mono Click");
    console.log(`monoMode = ${monoMode}, rbgMode = ${rgbMode}, eraseMode = ${eraseMode}`)

})

// RBG MODE
rbgBtn.addEventListener('click', () => {
    monoMode = false;
    rgbMode = true;
    eraseMode = false;
    console.log("rbg Click");
    console.log(`monoMode = ${monoMode}, rbgMode = ${rgbMode}, eraseMode = ${eraseMode}`)

})

rbgBtn.addEventListener('mouseenter', () => {
    rbgBtn.style.backgroundColor = `rgb(${randomColor()} ${randomColor()} ${randomColor()})`;
})

rbgBtn.addEventListener('mouseleave', () => {
    rbgBtn.style.backgroundColor = '#EFEFEF';
})

// ERASER MODE
eraseBtn.addEventListener('click', () => {
    monoMode = false;
    rgbMode = false;
    eraseMode = true;
    console.log("eraser Click");
    console.log(`monoMode = ${monoMode}, rbgMode = ${rgbMode}, eraseMode = ${eraseMode}`)
})

makeGrid();