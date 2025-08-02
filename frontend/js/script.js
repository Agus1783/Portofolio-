// const { error } = require("console");
// const endpoint = "http://localhost:3000";

// Menunggu hingga seluruh konten halaman HTML selesai dimuat
document.addEventListener('DOMContentLoaded', function() {

    // --- EFEK KETIK (TYPEWRITER EFFECT) ---
    const typingElement = document.querySelector('#beranda h1');

    // 1. Pilih elemen h1 dan siapkan teks yang akan diketik
    const texts = [
        "Halo, saya Wimbuh Agus Alim", // Ganti dengan nama Anda
        "Seorang Junior Web Developer.",
        "Selamat Datang di Portofolio Saya."
    ];
    let textIndex = 0; // Indeks untuk array 'texts'
    let charIndex = 0; // Indeks untuk karakter pada teks saat ini
    let isDeleting = false; // Status apakah sedang mengetik atau menghapus

    // 2. Buat fungsi untuk menjalankan animasi ketik
    function type() {
        const currentText = texts[textIndex];
        
        // Logika untuk mengetik atau menghapus
        if (isDeleting) {
            // Hapus karakter
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Tambah karakter
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        // Cek kondisi untuk mengubah status (mengetik/menghapus)
        if (!isDeleting && charIndex === currentText.length) {
            // Selesai mengetik, tunggu sebentar lalu mulai hapus
            isDeleting = true;
            setTimeout(type, 2000); // Waktu jeda sebelum menghapus
            return;
        } else if (isDeleting && charIndex === 0) {
            // Selesai menghapus, pindah ke teks berikutnya
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length; // Ulangi dari awal jika sudah habis
            setTimeout(type, 500); // Waktu jeda sebelum mengetik teks baru
            return;
        }

        // Atur kecepatan mengetik/menghapus
        const typingSpeed = isDeleting ? 100 : 200;
        setTimeout(type, typingSpeed);
    }

    // 3. Panggil fungsi type untuk pertama kali
    type();


    // --- VALIDASI FORM KONTAK ---

    // 1. Pilih elemen form
    const contactForm = document.querySelector('#kontak form');

    // 2. Tambahkan 'event listener' untuk event 'submit'
    contactForm.addEventListener('submit', function(event) {
        // 3. Hentikan aksi default form (yaitu me-refresh halaman)
        event.preventDefault();

        // 4. Ambil nilai dari setiap input
        const nama = document.querySelector('#nama').value.trim();
        const email = document.querySelector('#email').value.trim();
        const pesan = document.querySelector('#pesan').value.trim();

        // 5. Cek apakah ada kolom yang kosong
        if (nama === '' || email === '' || pesan === '') {
            // Jika ya, tampilkan pesan peringatan
            alert('Harap isi semua kolom yang wajib diisi!');
            return;
        } 

        // data yang akan dikirim ke server
        const formData = {
            nama: nama,
            email: email,
            pesan: pesan
        };

        // fetch api untuk mengirim data ke server
        fetch("http://localhost:8000/kontak", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json', //memberitahu server jika mengirim format json
            },
            body: JSON.stringify(formData), //mengubah form menjadi format json
        })
        .then(response => response.json())
        .then(data => {
            alert(data.message);
            contactForm.reset();
        })
        .catch((error) => {
            console.error('Error:', error);
            alert("Terjadi kesalahan saat mengirim pesan");
        })
    });

    // dark mode
    const mode = document.getElementById("mode");
    const hitam = document.body;
    
    if (mode) {
        mode.addEventListener("click", function() {
            hitam.classList.toggle("dark-mode");
            if (hitam.classList.contains("dark-mode")) {
                mode.src = "assets/icons/light_mode.png";
            } else {
                mode.src = "assets/icons/dark_mode.png";
            }
        });
    };

    // hamburger menu
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector("nav ul");

    hamburger.addEventListener("click", () => {
        // toggle class nav-active pada menu
        navMenu.classList.toggle("nav-active");
    });

    // logika scroll
    const animasiScroll = document.querySelectorAll(".animasi-scroll");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            // jika elemen masuk ke dalam viewport
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        }, {
            threshold: 1 //memicu saat 10% terlihat
        });
    });
    animasiScroll.forEach((el) => observer.observe(el));

    // atur waktu
    // const formatDate = (date) => {
    //     let tahun = date.getFullYear();
    //     let bulan = date.getMonth() + 1;
    //     let hari = date.getDate();
    //     let jam = date.getHours();
    //     let menit = date.getMinutes();
    //     let detik = date.getSeconds();
    // }
});
