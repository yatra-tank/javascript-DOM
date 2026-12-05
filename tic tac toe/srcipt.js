let cell = document.getElementsByClassName("cell");
console.log(cell);

let reset = document.getElementById("reset");
console.log(reset);

let prev = "0";

for (let i = 0; i < cell.length; i++) {
    cell[i].addEventListener("click", clickFunc)

    function clickFunc() {
        if (cell[i].textContent == "X" || cell[i].textContent == "0") {
        } else if (prev == "0") {
            cell[i].innerHTML = "X"
            prev = "X"
        } else {
            cell[i].innerHTML = "0";
            prev = "0"
        }
        win()
    }
}

let winCondn = [[0, 1, 2], [3, 4, 5], [6, 7, 8],
                [0, 3, 6], [1, 4, 7], [2, 5, 8],
                [0, 4, 8], [2, 4, 6]]

function win(){
    for (let i = 0; i < winCondn.length; i++){
        let text = []
        for (let j = 0; j < 3; j++){
            let idx = winCondn[i][j];
            text[j] = cell[idx].innerHTML;
        }
        if (text[0] !== "" && text[0] == text[i] && text[1] == text[2]){
            
        }
    }
}



function resetFunc() {
    for (let i = 0; i < cell.length; i++) {
        cell[i].innerHTML = "";
    }
    prev = "0";
}
reset.addEventListener("click", resetFunc);