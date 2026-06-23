let changeButton=document.querySelector("#change-shape");
let container=document.querySelector("#container");
function setDivisions(dimension){
    for(let i=1;i<=dimension;i++){
        let currentRow=document.createElement("div");
        currentRow.classList.add("row");
        currentRow.setAttribute("style","display:flex;");
        
        for(let j=1;j<=dimension;j++){
            let currentCell=document.createElement("div");
            currentCell.classList.add("cell");
            currentRow.appendChild(currentCell);
        }
        container.appendChild(currentRow);
    }
    let allDivisions=document.querySelectorAll("div");
    allDivisions=Array.from(allDivisions);
    allDivisions=allDivisions.filter((division)=>{
        return division.id !== "container";
    });
    allDivisions.forEach(function(division){
        
        division.addEventListener("mouseenter",()=>{
            division.style.color="red";
        });
        division.addEventListener("mouseleave",()=>{
            division.style.color="black";
        });
    });
}

setDivisions(16);
changeButton.addEventListener("click",()=>{
    let dimension;
    do{
        dimension=parseInt(prompt("What size would you like the sketch pad to be? Please input a positive number no greater than 100.",""));
        if(dimension===NaN){
            alert("Please enter a number.");
        }
        else if(dimension<1){
            alert("please enter at least size of 1.");
        }
        else if(dimension>100)      {
            alert("please do not enter a size greater than 100.");
        }
    } while(dimension===NaN||dimension<1||dimension>100)
    setDivisions(dimension);
});