document.getElementById("btnPlus").addEventListener("click",ic);
document.getElementById("btnMinus").addEventListener("click",dc);
document.getElementById("btnReset").addEventListener("click",resetcount);
document.getElementById("btnSave").addEventListener("click",savecount);
document.getElementById("btnLoad").addEventListener("click",loadcount);

let count = 0;

loadcount();

function updateCount(){
    document.getElementById("count").innerHTML = count ;
}

function ic(){
    count++;
    updateCount();
}

function dc(){
    if(count > 0){
        count--;
        updateCount();
    }
}

function resetcount(){
    count = 0;
    updateCount();
}

function savecount(){
    localStorage.setItem("count",count);
}

function loadcount(){
    let saved = localStorage.getItem("count");
    if (saved !== null){
        count = Number(saved);
    }
    updateCount();
}