document.addEventListener('DOMContentLoaded', () => {

    // =======================================================================
    // 1. SCROLL NAVBAR EFFECT & MOBILE MENU
    // =======================================================================
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Toggle Menu Mobile
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            
            // Animasi icon hamburger
            const spans = mobileToggle.querySelectorAll('span');
            if (mobileMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Tutup menu otomatis setelah klik link
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                const spans = mobileToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // =======================================================================
    // 2. INTERSECTION OBSERVER (SCROLL ANIMATIONS)
    // =======================================================================
    // Mengaktifkan animasi elemen ketika masuk ke dalam viewport layar
    const animationSelectors = [
        '.animate-slide-up', 
        '.animate-slide-left', 
        '.animate-slide-right', 
        '.animate-fade-in'
    ];

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Elemen akan ter-trigger jika 15% terlihat
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Unobserve agar animasi hanya terjadi satu kali (lebih ringan)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animationSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => scrollObserver.observe(el));
    });


    // =======================================================================
    // 3. DYNAMIC TESTIMONIAL RENDERING
    // =======================================================================
    // Data ini diambil langsung dari ulasan nyata Google Maps Dumuk Bareto
    const testimonialsData = [
        {
            name: "Agus Margono",
            role: "Local Guide · 492 ulasan",
            quote: "Hadir pertama kali di Dumuk Bareto sebagai jamuan makan siang untuk keluarga sesuai hasil poling yg dilakukan anak-anak. Saat masuk vibes kampung sundanya mengena.",
            color: "#4a7c59",
            initial: "A"
        },
        {
            name: "Coriandermixxx",
            role: "Local Guide · 75 ulasan",
            quote: "Pertama kali ke sini diajak temen untuk lunch dan wawww bener deh tempatnya asri, masih banyak hijau2nya dengan nuansa pedesaan banget padahal letaknya di tengah kota.",
            color: "#d48166",
            initial: "C"
        },
        {
            name: "Urip Dwisahsono",
            role: "Local Guide · 65 ulasan",
            quote: "Datang hari Minggu agak sore sekitar jam 3 an. Masih ramai tapi parkir dan tempat duduk masih cukup. Makanan sunda gaya jadul jaman baheula.",
            color: "#6688d4",
            initial: "U"
        }
    ];

    const testimonialContainer = document.getElementById('testimonial-container');
    
    if (testimonialContainer) {
        // Melakukan mapping data array untuk merender HTML secara dinamis
        const renderTestimonials = testimonialsData.map((item, index) => {
            const delay = (index * 0.15) + 0.1;
            return `
                <div class="testi-card animate-slide-up" style="animation-delay: ${delay}s;">
                    <p class="testi-quote">"${item.quote}"</p>
                    <div class="testi-author">
                        <div class="testi-avatar" style="background-color: ${item.color};">
                            ${item.initial}
                        </div>
                        <div class="testi-info">
                            <h4>${item.name}</h4>
                            <p>${item.role}</p>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        testimonialContainer.innerHTML = renderTestimonials;
        
        // Observe kembali card yang baru dibuat secara dinamis
        const newCards = testimonialContainer.querySelectorAll('.animate-slide-up');
        newCards.forEach(card => scrollObserver.observe(card));
    }


    // =======================================================================
    // 4. WHATSAPP API REDIRECT FUNCTION
    // =======================================================================
    // Fungsi ini dipasang di window agar bisa dipanggil langsung dari atribut onclick HTML
    window.openWA = (messageText) => {
        // Ganti dengan nomor WhatsApp aktif restoran Dumuk Bareto (Format 62xxx)
        const waNumber = '6281234567890'; 
        
        // Lakukan proses encoding agar spasi dan simbol aman di URL
        const encodedMessage = encodeURIComponent(messageText);
        const targetURL = `https://wa.me/${waNumber}?text=${encodedMessage}`;
        
        // Membuka tab baru yang langsung mengarah ke aplikasi WhatsApp
        window.open(targetURL, '_blank', 'noopener,noreferrer');
    };


    // =======================================================================
    // 5. LIVE STORE STATUS CHECKER (Buka/Tutup)
    // =======================================================================
    // Fungsi ini mengecek jam perangkat pengguna. Berdasarkan data, Dumuk Bareto 
    // Buka Pukul 08:00 dan Tutup Pukul 22:00.
    const checkStoreStatus = () => {
        const statusBadge = document.getElementById('status-toko');
        if (!statusBadge) return;

        const currentTime = new Date();
        // Set zona waktu ke Asia/Jakarta secara spesifik jika diperlukan, 
        // namun untuk client-side biasanya mengambil waktu device.
        const currentHour = currentTime.getHours();
        
        const openHour = 8;  // Jam 08:00
        const closeHour = 22; // Jam 22:00

        // Menghapus state awal (loading)
        statusBadge.classList.remove('loading');

        if (currentHour >= openHour && currentHour < closeHour) {
            statusBadge.classList.add('open');
            statusBadge.innerHTML = '<span style="margin-right:4px;">🟢</span> Buka (Tutup 22.00)';
        } else {
            statusBadge.classList.add('closed');
            statusBadge.innerHTML = '<span style="margin-right:4px;">🔴</span> Tutup (Buka 08.00)';
        }
    };

    // Jalankan pengecekan status saat halaman dimuat pertama kali
    checkStoreStatus();
    
    // Opsional: Perbarui status setiap menit agar realtime tanpa refresh halaman
    setInterval(checkStoreStatus, 60000);

});