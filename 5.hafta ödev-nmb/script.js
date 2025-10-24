let sepetUrunSayisi = 0;
const sepetSayisiElementi = document.getElementById('sepet-sayisi');
const sepeteEkleButonlari = document.querySelectorAll('.sepete-ekle-btn');


sepeteEkleButonlari.forEach(button => {
    button.addEventListener('click', function() {
       
        sepetUrunSayisi += 1;
        
        
        sepetSayisiElementi.textContent = sepetUrunSayisi;

       
        const urunAdi = this.closest('.urun-kart').querySelector('h3').textContent;
        alert(`${urunAdi} sepete eklendi!`);
    });
});


function sepetiGoster() {
    if (sepetUrunSayisi === 0) {
        alert("Sepetinizde henüz ürün bulunmamaktadır.");
    } else {
        alert(`Sepetinizde toplam ${sepetUrunSayisi} ürün var. (Daha karmaşık sepet detayları için ek kodlama gerekir.)`);
    }
}

let slideIndex = 0;
showSlides(); 

function showSlides() {
    let i;
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");

   
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    
    slideIndex++;
    if (slideIndex > slides.length) { 
        slideIndex = 1; 
    }

    
    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active";
    
   
    setTimeout(showSlides, 4000); 
}


function currentSlide(n) {
    let i;
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");

    if (n > slides.length) { slideIndex = 1; }
    if (n < 1) { slideIndex = slides.length; }
    
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    slides[n - 1].style.display = "block";
    dots[n - 1].className += " active";
    
    slideIndex = n; 
}