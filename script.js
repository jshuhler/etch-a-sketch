const gridContainer = document.querySelector(".grid-container");

function makeGrid(n) {
    for (let row = 0; row < n; row++) {
        for (let col = 0; col < n; col++) {
            const gridSquare = document.createElement("grid-square");
            gridSquare.style.cssText = "background-color: blue; width: 5px; height: 5px;";
            gridContainer.appendChild(gridSquare);
        }
    }
}

makeGrid(16);