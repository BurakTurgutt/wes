const alt = document.getElementById("altEkran");
const yazilar = document.querySelectorAll(".yazi");
let sayac = 1;

function goster() {
    sayac++;

    if (sayac % 2 != 0) {
        alt.classList.remove("gosterBorder");
        alt.classList.add("yok");
        yazilar.forEach(yazi => {
            yazi.classList.remove("gosterYazi");
            yazi.classList.add("yok");
        });
    } else {
        alt.classList.remove("yok");
        alt.classList.add("gosterBorder");

        yazilar.forEach(yazi => {
            yazi.classList.remove("yok");
            yazi.classList.add("gosterYazi");
        });
    }
}
