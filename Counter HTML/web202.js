
const Decrease = document.getElementById("decrease");
const Reset = document.getElementById("reset");
const Increase = document.getElementById("increase");
const Kount = document.getElementById("count");

let count = 0;

Increase.onclick = function (){
    count++;
    Kount.textContent = count;
}


Decrease.onclick = function (){
    count--;
    Kount.textContent = count;
}

Reset.onclick = function (){
    count = 0;
    Kount.textContent = count;
}
