function masuk() {

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    document.getElementById("errNama").innerHTML = "";
    document.getElementById("errEmail").innerHTML = "";
    document.getElementById("errPass").innerHTML = "";

    let sukses = true;



    if (nama.length < 3) {

        document.getElementById("errNama").innerHTML =
        "Nama terlalu pendek";

        sukses = false;
    }



    if (email == "") {

        document.getElementById("errEmail").innerHTML =
        "Email belum diisi";

        sukses = false;
    }



    if (password == "") {

        document.getElementById("errPass").innerHTML =
        "Password wajib diisi";

        sukses = false;

    } else if (password.length < 6) {

        document.getElementById("errPass").innerHTML =
        "Password minimal 6 karakter";

        sukses = false;
    }



    if (sukses) {

        document.getElementById("popup").style.display = "none";

        const notif = document.createElement("div");

        notif.id = "notifBox";

        notif.innerHTML = `
            <h2>Halo ${nama}</h2>
            <p>Selamat datang ke furab</p>

            <button onclick="tutupNotif()">
                Mulai Belanja
            </button>
        `;

        document.body.appendChild(notif);
    }
}



function tutupNotif() {

    document.getElementById("notifBox").remove();
}




const tombolBeli =
document.querySelectorAll(".card button");

tombolBeli.forEach(function(btn) {

    btn.addEventListener("click", function() {

        const namaMenu =
        this.parentElement.querySelector("h3").innerText;

        tampilNotif(namaMenu + " dibeli");

    });

});




function tampilNotif(teks) {

    const notif = document.createElement("div");

    notif.innerText = teks;

    notif.style.position = "fixed";
    notif.style.bottom = "20px";
    notif.style.right = "20px";

    notif.style.background = "#EC407A";
    notif.style.color = "white";

    notif.style.padding = "12px 20px";

    notif.style.borderRadius = "10px";

    notif.style.boxShadow =
    "0 0 10px rgba(0,0,0,0.2)";

    notif.style.zIndex = "99999";

    document.body.appendChild(notif);

    setTimeout(function() {

        notif.remove();

    }, 2000);

}