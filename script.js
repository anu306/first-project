let a = document.getElementById("heading");
a.innerHTML=("heading changed");

a.classList.add("pink");

setTimeout(function() {
    a.innerHTML ="5 seconds have passed";

}, 5000);