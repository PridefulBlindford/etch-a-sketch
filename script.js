let changeButton=document.querySelector("#change-shape");
let container=document.querySelector("#container");
function setDivisions(dimension){
    for(let i=1;i<=dimension;i++){
        let currentRow=document.createElement("div");
        currentRow.classList.add("row");
        currentRow.setAttribute("style","display:flex;");
        
        for(int j=1;j<=dimension;j++){
            let currentCell=document.createElement("div");
            currentCell.classList.add("cell");
            currentRow.appendChild(currentCell);
        }
        container.appendChild(currentRow);
    }
}

