let getal = 0;

let counterDisplay = document.getElementById("counter");
let clickButton = document.getElementById("clickButton");

clickButton.addEventListener("click", function() {

    
    getal++;

    
    if (getal === 10) {
        getal = 0;
    }

    
    counterDisplay.textContent = getal;
});
