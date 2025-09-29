// Mendapatkan elemen form
const loginForm = document.querySelector('form');

// Mendapatkan elemen input
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

// Mendengarkan event 'submit' pada form
loginForm.addEventListener('submit', function(event) {
    // Mencegah form disubmit secara default
    event.preventDefault();

    // Validasi sederhana: pastikan kolom tidak kosong
    if (usernameInput.value.trim() === '' || passwordInput.value.trim() === '') {
        alert('Nama pengguna dan kata sandi tidak boleh kosong!');
        return; // Menghentikan eksekusi
    }

    // Jika validasi berhasil, arahkan ke halaman berikutnya
    window.location.href = 'halaman_berikutnya.html';
});