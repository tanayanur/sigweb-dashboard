const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});


function tampilTanggal() {

    const hariIni = new Date();
    const tanggal = hariIni.toDateString();

    document.getElementById("tanggal").innerHTML = tanggal;
}

function pesanPenutup() {

    document.getElementById("closing").innerHTML =
    "Terima kasih telah meluangkan waktu untuk mengunjungi portofolio ini.Semoga informasi yang disajikan dapat memberikan gambaran mengenai pengalaman dan kemampuan yang saya miliki. Saya selalu terbuka untuk kesempatan belajar, berkolaborasi, dan berkembang di masa depan.";
}

function scrollAtas() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

function filterPengalaman(kategori) {

    const pengalaman = document.querySelectorAll(".pengalaman");

    pengalaman.forEach(function(item){

        if (kategori === "all") {
            item.style.display = "list-item";
        }

        else if (item.classList.contains(kategori)) {
            item.style.display = "list-item";
        }

        else {
            item.style.display = "none";
        }

    });

}