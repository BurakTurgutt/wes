const card1 = document.getElementById("card1");
const card2 = document.getElementById("card2");
const card3 = document.getElementById("card3");
const card4 = document.getElementById("card4");
const card5 = document.getElementById("card5");
const card6 = document.getElementById("card6");

function degerAta(deger) {
    localStorage.setItem("deger", deger);
}

if (card1) {
    card1.addEventListener("click", () => degerAta(1));
}
if (card2) {
    card2.addEventListener("click", () => degerAta(2));
}
if (card3) {
    card3.addEventListener("click", () => degerAta(3));
}
if (card4) {
    card4.addEventListener("click", () => degerAta(4));
}
if (card5) {
    card5.addEventListener("click", () => degerAta(5));
}
if (card6) {
    card6.addEventListener("click", () => degerAta(6));
}

