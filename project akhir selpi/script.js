document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Smooth Scrolling untuk link navigasi
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Filter Portfolio Sederhana
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Hapus kelas aktif dari semua tombol
            filterBtns.forEach(b => b.classList.remove('active'));
            // Tambahkan kelas aktif ke tombol yang diklik
            btn.classList.add('active');

            // Logika filter (Simulasi)
            const filterValue = btn.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                // Dalam skenario nyata, Anda akan menyembunyikan/menampilkan berdasarkan kategori
                // Karena ini kotak kosong, kita beri efek transisi opasitas saja sebagai simulasi
                item.style.opacity = '0';
                setTimeout(() => {
                    if (filterValue === 'all' || item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                        setTimeout(() => item.style.opacity = '1', 50);
                    } else {
                        item.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // 3. Pencegahan submit form untuk simulasi
    const form = document.getElementById('myForm');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Terima kasih! Pesan Anda (simulasi) telah terkirim.');
            form.reset();
        });
    }
});