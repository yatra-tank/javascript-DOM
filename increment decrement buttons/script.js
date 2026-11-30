let a = 0;

let h1 = document.getElementById("h1");
let inc = document.getElementById("inc");
let dec = document.getElementById("dec");
let reset = document.getElementById("reset");

inc.addEventListener("click", incFunc);
function incFunc() {
    a++;
    h1.textContent = `${a}`;
}

dec.addEventListener("click", decFunc);
function decFunc() {
    a--;
    h1.textContent = `${a}`;
}

reset.addEventListener("click", resetFunc);
function resetFunc() {
    a = 0;
    h1.textContent = `${a}`;
}