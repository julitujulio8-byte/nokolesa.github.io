// animasi saat scroll
window.addEventListener("scroll", function() {
    let aboutImg = document.querySelector(".about-img");
    let aboutText = document.querySelector(".about-text");

    let position = aboutImg.getBoundingClientRect().top;
    let screen = window.innerHeight;

    if(position < screen) {
        aboutImg.style.transform = "translateX(0)";
        aboutImg.style.opacity = "1";

        aboutText.style.transform = "translateX(0)";
        aboutText.style.opacity = "1";
    }
});

// efek navbar saat scroll
window.addEventListener("scroll", function() {
    let navbar = document.getElementById("navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

document.querySelectorAll(".form").forEach(form => {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        let btn = form.querySelector(".btn");

        btn.innerText = "Processing...";
        btn.style.background = "#22c55e";

        setTimeout(() => {
            btn.innerText = "Success ✔";
        }, 1500);
    });
});

function showImage() {
    document.getElementById("popup").style.display = "flex";
}

// klik luar gambar untuk tutup
document.getElementById("popup").addEventListener("click", function() {
    this.style.display = "none";
});

function openMateri() {
    document.getElementById("materiModal").style.display = "block";
}

function closeMateri() {
    document.getElementById("materiModal").style.display = "none";
}

// klik luar untuk tutup
window.onclick = function(event) {
    let modal = document.getElementById("materiModal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}