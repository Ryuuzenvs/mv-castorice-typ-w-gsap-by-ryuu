document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('startButton');
    const photoElement = document.getElementById('current-photo');
    const lyrics = [
        "Sebenarnya aku ingin mengungkapkan rasa",
        "Tapi mengapa aku selalu tak bisa",
        "Bagaimana caranya agar dirimu",
        "Bisa tahu",
        "kalau aku suka",
        "Suka",
        "suka",
        "suka sama kamu"
    ];

    const photoPaths = [
        "gambar1.jpg", "gambar2.jpg", "gambar3.jpg", "gambar4.jpg",
        "gambar5.jpg", "gambar6.jpg", "gambar7.jpg", "gambar8.jpg"
    ];

    const lyricElements = lyrics.map((_, index) => document.getElementById(`lyric-line-${index + 1}`));

    // Atur teks lirik di awal, ini memperbaiki bug
    lyricElements.forEach((el, index) => {
        el.textContent = lyrics[index];
        gsap.set(el, { opacity: 0 });
    });

    const tl = gsap.timeline({ paused: true });

    // -------------------------------------------------------------------------------------
    // ADEGAN 1: LIRIK "Sebenarnya aku ingin mengungkapkan rasa"
    // FOTO: gambar1.png
    // -------------------------------------------------------------------------------------
    // Tampilkan foto pertama secara instan
    gsap.set(photoElement, { opacity: 1 });
    photoElement.src = photoPaths[0];

    // Animasi: Lirik pertama muncul dengan fade-in
    tl.to(lyricElements[0], { opacity: 1 });
    
    // Jeda: Durasi lirik tampil sebelum transisi berikutnya
    tl.to({}, { duration: 4.5 });

    // -------------------------------------------------------------------------------------
    // ADEGAN 2: LIRIK "Tapi mengapa aku selalu tak bisa"
    // FOTO: gambar2.png
    // -------------------------------------------------------------------------------------
    // Transisi Lirik: Lirik sebelumnya menghilang dengan fade-out
    tl.to(lyricElements[0], { opacity: 0, duration: 0.5 });
    
    // Transisi Foto: Ganti foto secara instan di waktu yang sama dengan lirik menghilang
    tl.call(() => photoElement.src = photoPaths[1], null, "<");

    // Animasi: Lirik baru muncul dengan fade-in
    tl.to(lyricElements[1], { opacity: 1 }, "<");

    // Jeda: Durasi lirik tampil
    tl.to({}, { duration: 3.5 });
    
    // -------------------------------------------------------------------------------------
    // ADEGAN 3: LIRIK "Bagaimana caranya agar dirimu"
    // FOTO: gambar3.png
    // -------------------------------------------------------------------------------------
    // Transisi Lirik: Lirik sebelumnya menghilang (kita bisa ubah durasi di sini)
    tl.to(lyricElements[1], { opacity: 0, duration: 0.8 });
    
    // Transisi Foto: Ganti foto secara instan
    tl.call(() => photoElement.src = photoPaths[2], null, "<");

    // Animasi: Lirik baru muncul (kita bisa ubah durasi/efek di sini)
    tl.to(lyricElements[2], { opacity: 1}, "<");

    // Jeda
    tl.to({}, { duration: 3.5 });

    // -------------------------------------------------------------------------------------
    // ADEGAN 4: LIRIK "Bisa tahu"
    // FOTO: gambar4.png
    // -------------------------------------------------------------------------------------
    // Transisi Lirik: Lirik sebelumnya menghilang
    tl.to(lyricElements[2], { opacity: 0, duration: 0.5 });
    
    // Transisi Foto: Ganti foto
    tl.call(() => photoElement.src = photoPaths[3], null, "<");

    // Animasi: Lirik baru muncul
    tl.to(lyricElements[3], { opacity: 1 }, "<");

    // Jeda
    tl.to({}, { duration: 1.5 }); // Lirik ini lebih pendek, jadi jeda juga lebih pendek

    // -------------------------------------------------------------------------------------
    // ADEGAN 5: LIRIK "kalau aku suka"
    // FOTO: gambar5.png
    // -------------------------------------------------------------------------------------
    // Transisi Lirik: Lirik sebelumnya (lirik ke-4) menghilang
    tl.to(lyricElements[3], { opacity: 0, duration: 0.5 });
    
    // Transisi Foto: Ganti foto secara instan
    tl.call(() => photoElement.src = photoPaths[4], null, "<");

    // Animasi: Lirik baru (lirik ke-5) muncul
    tl.to(lyricElements[4], { opacity: 1 }, "<");

    // Jeda: Durasi lirik tampil
    tl.to({}, { duration: 1.5 });

    // -------------------------------------------------------------------------------------
    // ADEGAN 6: LIRIK "Suka"
    // FOTO: gambar6.png
    // -------------------------------------------------------------------------------------
    // Transisi Lirik: Lirik sebelumnya (lirik ke-5) menghilang
    tl.to(lyricElements[4], { opacity: 0, duration: 0.5 });
    
    // Transisi Foto: Ganti foto secara instan
    tl.call(() => photoElement.src = photoPaths[5], null, "<");

    // Animasi: Lirik baru (lirik ke-6) muncul
    tl.to(lyricElements[5], { opacity: 1 }, "<");

    // Jeda: Durasi lirik tampil
    tl.to({}, { duration: 0.7 });

    // -------------------------------------------------------------------------------------
    // ADEGAN 7: LIRIK "suka"
    // FOTO: gambar7.png
    // -------------------------------------------------------------------------------------
    // Transisi Lirik: Lirik sebelumnya (lirik ke-6) menghilang
    tl.to(lyricElements[5], { opacity: 0, duration: 0.5 });
    
    // Transisi Foto: Ganti foto secara instan
    tl.call(() => photoElement.src = photoPaths[6], null, "<");

    // Animasi: Lirik baru (lirik ke-7) muncul
    tl.to(lyricElements[6], { opacity: 1 }, "<");

    // Jeda: Durasi lirik tampil
    tl.to({}, { duration: 0.7 });

    // -------------------------------------------------------------------------------------
    // ADEGAN 8: LIRIK "Suka sama kamu"
    // FOTO: gambar8.png
    // -------------------------------------------------------------------------------------
    // Transisi Lirik: Lirik sebelumnya (lirik ke-7) menghilang
    tl.to(lyricElements[6], { opacity: 0, duration: 0.5 });
    
    // Transisi Foto: Ganti foto secara instan
    tl.call(() => photoElement.src = photoPaths[7], null, "<");

    // Animasi: Lirik baru (lirik ke-8) muncul
    tl.to(lyricElements[7], { opacity: 1 }, "<");

    // Jeda: Durasi lirik tampil
    tl.to({}, { duration: 1 });

    // -------------------------------------------------------------------------------------
    // AKHIR: Halaman Kredit dan Tombol Replay
    // -------------------------------------------------------------------------------------
    tl.to(lyricElements[7], { opacity: 0, duration: 0.5 });
    tl.to({}, { duration: 1 });
    tl.call(() => {
        document.getElementById('credits-container').classList.add('show');
    });

    // -------------------------------------------------------------------------------------
    // Event Listener
    // -------------------------------------------------------------------------------------
    const creditsContainer = document.getElementById('credits-container');
    const replayButton = document.getElementById('replayButton');

    startButton.addEventListener('click', () => {
        startButton.style.display = 'none';
		music.play();
        tl.play();

    });

    // Perubahan: Tombol Replay akan me-reload halaman
    replayButton.addEventListener('click', () => {
        location.reload();
    });
});