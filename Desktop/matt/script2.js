const yazi1 = document.getElementById("yazi1");
const yazi2 = document.getElementById("yazi2");
const yazi3 = document.getElementById("yazi3");
const yazi4 = document.getElementById("yazi4");
const yazi5 = document.getElementById("yazi5");
const yazi6 = document.getElementById("yazi6");
const baslik = document.getElementById("baslik1");

const li1 = document.createElement("li");
const li2 = document.createElement("li");
const li3 = document.createElement("li");
const li4 = document.createElement("li");
const li5 = document.createElement("li");
const li6 = document.createElement("li");
const li7 = document.createElement("li");
const li8 = document.createElement("li");
const li9 = document.createElement("li");
const li10 = document.createElement("li");
const li11 = document.createElement("li");
const li12 = document.createElement("li");
const li13 = document.createElement("li");
const li14 = document.createElement("li");
const li15 = document.createElement("li");
const li16 = document.createElement("li");

const ulLer = document.querySelectorAll("#islem ul ul");

const ulUst = ulLer[0];//burda index ile ulaşıyoruz yukarıdakai ilk yazdığımız ul ye bu şelkilde ulaşıyoruz 
const ulAlt = ulLer[1];//burdada ikinci ulye eğer bir tane daah olsaydı ulLer[2] diyip onda ulaşabilirdim




function islem1() {

    ulAlt.innerHTML = "";
    ulUst.innerHTML = "";

    yazi1.className = "nav-link text-white active bg-primary rounded";
    yazi2.className = "nav-link text-white";
    yazi3.className = "nav-link text-white";
    yazi4.className = "nav-link text-white";
    yazi5.className = "nav-link text-white";
    yazi6.className = "nav-link text-white";

    baslik.innerText = "4 İşlem";

    li1.innerHTML = "Toplama (+) işlemi sayıları bir araya getirerek toplam sonucu verir.";
    li2.innerHTML = "Çıkarma (-) işlemi bir sayıdan diğerini çıkararak farkı bulur.";
    li3.innerHTML = "Çarpma (×) işlemi sayının kendisiyle tekrar tekrar toplanmasıdır.";
    li4.innerHTML = "Bölme (÷) işlemi bir sayının eşit parçalara ayrılmasını sağlar.";
    li5.innerHTML = "İşlem yapmak için önce sayılar girilir.";
    li6.innerHTML = "Daha sonra yapılacak işlem seçilir.";
    li7.innerHTML = "İşlem önceliğine göre hesplanır.";
    li8.innerHTML = "İşlem önceliği çarpma ve bölme toplama ve çıkarmadan önce yapılır.";
    li9.innerHTML = "Ondalıklı sayılarla işlem yapılabilir.";
    li10.innerHTML = "Birden fazla işlem varsa işlem sırasına dikkat edilir.";

    li11.innerHTML = "Bölme işleminde bölen sıfır olamaz.";
    li12.innerHTML = "İşlem önceliğine uyulmalıdır.";
    li13.innerHTML = "Çarpma ve bölme işlemleri önce yapılır.";
    li14.innerHTML = "Toplama ve çıkarma işlemleri sonra yapılır.";
    li15.innerHTML = "Parantez varsa önce parantez içi hesaplanır.";
    li16.innerHTML = "Yanlış sayı girilmesi sonucu hatalı yapar.";

    ulUst.append(li1, li2, li3, li4, li5, li6, li7, li8, li9, li10);
    ulAlt.append(li11, li12, li13, li14, li15, li16);

}

function islem2() {

    ulAlt.innerHTML = "";
    ulUst.innerHTML = "";

    yazi1.className = "nav-link text-white";
    yazi2.className = "nav-link text-white active bg-primary rounded";
    yazi3.className = "nav-link text-white";
    yazi4.className = "nav-link text-white";
    yazi5.className = "nav-link text-white";
    yazi6.className = "nav-link text-white";

    baslik.innerText = "Karekök";

    li1.innerHTML = "Karekök işlemi bir sayının hangi sayının karesi olduğunu bulur.";
    li2.innerHTML = "√ sembolü karekökü ifade eder.";
    li3.innerHTML = "Pozitif sayıların karekökü pozitiftir.";
    li4.innerHTML = "Negatif sayıların reel sayılarda karekökü yoktur.";
    li5.innerHTML = "Tam kare sayılarda sonuç tam sayıdır.";
    li6.innerHTML = "Tam kare olmayan sayılarda sonuç ondalıklı çıkar.";
    li7.innerHTML = "Karekök alma işlemi üs alma işleminin tersidir.";
    li8.innerHTML = "Büyük sayılarda hesap makinesi kullanılabilir.";
    li9.innerHTML = "√25 = 5 şeklinde hesaplanır.";
    li10.innerHTML = "Kök içindeki sayı küçüldükçe sonuç da küçülür.";

    li11.innerHTML = "Kök içindeki sayı negatif olmamalıdır.";
    li12.innerHTML = "Tam kare olup olmadığı kontrol edilmelidir.";
    li13.innerHTML = "Sonuç yaklaşık olabilir.";
    li14.innerHTML = "Kök içi sadeleştirilebilir.";
    li15.innerHTML = "İşlem hataları sonucu değiştirir.";
    li16.innerHTML = "Karekök ile karesi karıştırılmamalıdır.";

    ulUst.append(li1, li2, li3, li4, li5, li6, li7, li8, li9, li10);
    ulAlt.append(li11, li12, li13, li14, li15, li16);

}

function islem3() {

    ulAlt.innerHTML = "";
    ulUst.innerHTML = "";

    yazi1.className = "nav-link text-white";
    yazi2.className = "nav-link text-white";
    yazi3.className = "nav-link text-white active bg-primary rounded";
    yazi4.className = "nav-link text-white";
    yazi5.className = "nav-link text-white";
    yazi6.className = "nav-link text-white";

    baslik.innerText = "Kesirler";

    li1.innerHTML = "Kesirler bir bütünün parçalarını gösterir.";
    li2.innerHTML = "Pay üstte, payda altta bulunur.";
    li3.innerHTML = "Payda sıfır olamaz.";
    li4.innerHTML = "Eşit paydalı kesirler kolayca toplanır.";
    li5.innerHTML = "Farklı paydalı kesirlerde paydalar eşitlenir.";
    li6.innerHTML = "Çarpma işleminde paylar ve paydalar çarpılır.";
    li7.innerHTML = "Bölme işleminde ikinci kesir ters çevrilir.";
    li8.innerHTML = "Kesirler sadeleştirilebilir.";
    li9.innerHTML = "Bileşik kesirler tam sayılı kesre çevrilebilir.";
    li10.innerHTML = "Kesirler ondalık sayıya dönüştürülebilir.";

    li11.innerHTML = "Payda sıfır olmamalıdır.";
    li12.innerHTML = "Sadeleştirme doğru yapılmalıdır.";
    li13.innerHTML = "Payda eşitleme hataları sonucu değiştirir.";
    li14.innerHTML = "Ters çevirme kuralı unutulmamalıdır.";
    li15.innerHTML = "İşlem sırası korunmalıdır.";
    li16.innerHTML = "Negatif işaretlere dikkat edilmelidir.";

    ulUst.append(li1, li2, li3, li4, li5, li6, li7, li8, li9, li10);
    ulAlt.append(li11, li12, li13, li14, li15, li16);
}

function islem4() {

    ulAlt.innerHTML = "";
    ulUst.innerHTML = "";

    yazi1.className = "nav-link text-white";
    yazi2.className = "nav-link text-white";
    yazi3.className = "nav-link text-white";
    yazi4.className = "nav-link text-white active bg-primary rounded";
    yazi5.className = "nav-link text-white";
    yazi6.className = "nav-link text-white";

    baslik.innerText = "Trigonometri";

    li1.innerHTML = "Trigonometri açı ve kenar ilişkilerini inceler.";
    li2.innerHTML = "Sinüs, kosinüs ve tanjant temel fonksiyonlardır.";
    li3.innerHTML = "Dik üçgenlerde kullanımı yaygındır.";
    li4.innerHTML = "Açılar derece veya radyan cinsinden olabilir.";
    li5.innerHTML = "sin = karşı / hipotenüs";
    li6.innerHTML = "cos = komşu / hipotenüs";
    li7.innerHTML = "tan = karşı / komşu";
    li8.innerHTML = "Birim çemberde de tanımlanır.";
    li9.innerHTML = "Fonksiyon değerleri -1 ile 1 arasındadır.";
    li10.innerHTML = "Hesap makinesi kullanılabilir.";

    li11.innerHTML = "Açı birimine dikkat edilmelidir.";
    li12.innerHTML = "Derece ve radyan karıştırılmamalıdır.";
    li13.innerHTML = "Tan90 tanımsızdır.";
    li14.innerHTML = "Fonksiyon değerleri işaret değiştirebilir.";
    li15.innerHTML = "Üçgenin türü doğru belirlenmelidir.";
    li16.innerHTML = "Hatalı oran sonucu değiştirir.";

    ulUst.append(li1, li2, li3, li4, li5, li6, li7, li8, li9, li10);
    ulAlt.append(li11, li12, li13, li14, li15, li16);
}

function islem5() {

    ulAlt.innerHTML = "";
    ulUst.innerHTML = "";

    yazi1.className = "nav-link text-white";
    yazi2.className = "nav-link text-white";
    yazi3.className = "nav-link text-white";
    yazi4.className = "nav-link text-white";
    yazi5.className = "nav-link text-white active bg-primary rounded";
    yazi6.className = "nav-link text-white";

    baslik.innerText = "Analitik geometri";

    li1.innerHTML = "Analitik geometri koordinat düzleminde çalışır.";
    li2.innerHTML = "Noktalar (x,y) şeklinde gösterilir.";
    li3.innerHTML = "Doğrular denklemlerle ifade edilir.";
    li4.innerHTML = "Eğim doğruyun dikliğini gösterir.";
    li5.innerHTML = "İki nokta arası uzaklık hesaplanabilir.";
    li6.innerHTML = "Orta nokta formülü kullanılabilir.";
    li7.innerHTML = "Paralel doğruların eğimleri eşittir.";
    li8.innerHTML = "Dik doğruların eğimleri çarpımı -1’dir.";
    li9.innerHTML = "Çember denklemleri vardır.";
    li10.innerHTML = "Koordinat sistemi dört bölgeden oluşur.";

    li11.innerHTML = "Noktaların koordinatları doğru yazılmalıdır.";
    li12.innerHTML = "Eğim hesabında hata yapılmamalıdır.";
    li13.innerHTML = "İşaretlere dikkat edilmelidir.";
    li14.innerHTML = "Formüller doğru uygulanmalıdır.";
    li15.innerHTML = "Negatif değerler sonucu etkiler.";
    li16.innerHTML = "Grafik yorumlama önemlidir.";

    ulUst.append(li1, li2, li3, li4, li5, li6, li7, li8, li9, li10);
    ulAlt.append(li11, li12, li13, li14, li15, li16);

}

function islem6() {

    ulAlt.innerHTML = "";
    ulUst.innerHTML = "";

    yazi1.className = "nav-link text-white";
    yazi2.className = "nav-link text-white";
    yazi3.className = "nav-link text-white";
    yazi4.className = "nav-link text-white";
    yazi5.className = "nav-link text-white";
    yazi6.className = "nav-link text-white active bg-primary rounded";

    baslik.innerText = "Parabol";

    li1.innerHTML = "Parabol ikinci dereceden fonksiyonların grafiğidir.";
    li2.innerHTML = "Genel denklemi ax² + bx + c şeklindedir.";
    li3.innerHTML = "a katsayısı yönü belirler.";
    li4.innerHTML = "a pozitifse parabol yukarı açılır.";
    li5.innerHTML = "a negatifse aşağı açılır.";
    li6.innerHTML = "Tepe noktası maksimum veya minimumdur.";
    li7.innerHTML = "Simetri ekseni vardır.";
    li8.innerHTML = "Kökler x eksenini kestiği noktalardır.";
    li9.innerHTML = "Grafik U şeklindedir.";
    li10.innerHTML = "Fonksiyon değeri hesaplanabilir.";

    li11.innerHTML = "a sıfır olamaz.";
    li12.innerHTML = "Katsayılar doğru kullanılmalıdır.";
    li13.innerHTML = "Tepe noktası yanlış hesaplanmamalıdır.";
    li14.innerHTML = "Kökler karmaşık olabilir.";
    li15.innerHTML = "Grafik yönü kontrol edilmelidir.";
    li16.innerHTML = "İşlem hataları sonucu değiştirir.";

    ulUst.append(li1, li2, li3, li4, li5, li6, li7, li8, li9, li10);
    ulAlt.append(li11, li12, li13, li14, li15, li16);

}
