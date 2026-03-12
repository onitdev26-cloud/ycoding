const counter = document.getElementById('count');

let count = 0;

function plus () {
    count++;
    counter.textContent = count;
}

function minus () {
    count--;
    counter.textContent = count;
}