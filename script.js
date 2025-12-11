const gridContainer = document.querySelector(".grid-container");

// // function makeGrid() {
// //     for (let row = 0; row < 16; row++) {
// //         const gridRow = document.createElement("grid-row");
// //         gridRow.style.cssText = "display: flex; flex-grow: 1; background-color: blue;";
// //         gridContainer.appendChild(gridRow);
// //         for (let col = 0; col < 16; col++) {
// //             const gridCol = document.createElement("grid-col");
// //             gridCol.style.cssText = "display: flex; flex-grow: 1; background-color: red;";
// //             gridContainer.appendChild(gridCol);
// //         }
// //     }
// // }

// // makeGrid();

function makeGrid() {
    for (let row = 0; row < 16; row++) {
        for (let col = 0; col < 16; col++) {
            const gridRow = document.createElement("grid-row");
            gridRow.style.cssText = "display: flex; flex-grow: 1; background-color: #dbdbdb; min-width: 60px;";
            gridContainer.appendChild(gridRow);
            gridRow.addEventListener('mouseenter', () => {
                gridRow.style.backgroundColor = "black";
            })
        }
    } 
}

makeGrid();




