document.addEventListener('DOMContentLoaded', function() {
    const registerButton = document.querySelector('.register-button');
    const fullnameInput = document.getElementById('fullname');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm_password');

    registerButton.addEventListener('click', function(event) {
        // Mencegah tautan mengarah ke halaman lain secara langsung
        event.preventDefault();

        // Validasi sederhana: pastikan semua kolom tidak kosong
        if (fullnameInput.value.trim() === '' ||
            usernameInput.value.trim() === '' ||
            emailInput.value.trim() === '' ||
            passwordInput.value.trim() === '' ||
            confirmPasswordInput.value.trim() === '') {
            alert('Semua kolom harus diisi!');
            return; // Menghentikan eksekusi jika ada kolom kosong
        }

        // Memeriksa apakah password dan konfirmasi password cocok
        if (passwordInput.value !== confirmPasswordInput.value) {
            alert('Kata sandi dan konfirmasi kata sandi tidak cocok!');
            return;
        }

        // Jika semua validasi berhasil, arahkan ke halaman sukses
        window.location.href = 'proses_register.html';
    });
});