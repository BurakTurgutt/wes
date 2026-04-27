const alt = document.getElementById("altEkran");

let sayac = 1;
function goster() {
    sayac++;
    if (sayac % 2 == 0) {
        alt.style.display = "block";
    }
    else {
        alt.style.display = "none";
    }
}