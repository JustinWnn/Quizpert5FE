document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.querySelector('form');
    const phoneInput = document.querySelector('#phone');

    if(phoneInput) {
        phoneInput.addEventListener('input', () => {
            phoneInput.value = phoneInput.value.replace(/\D/g, '');
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const nameInput = document.querySelector('#name');
            const emailInput = document.querySelector('#email');
            const passwordInput = document.querySelector('#password');
            const confirmPasswordInput = document.querySelector('#confirm_password');
            const currentPhoneInput = document.querySelector('#phone');
            const name = nameInput ? nameInput.value.trim() : '';
            const email = emailInput ? emailInput.value.trim() : '';
            const password = passwordInput ? passwordInput.value : '';
            const confirmPassword = confirmPasswordInput ? confirmPasswordInput.value : '';
            const phone = currentPhoneInput ? currentPhoneInput.value.trim() : '';

            if (name === "" || email === "" || phone === "" || password === "" || confirmPassword === "") {
                alert("Semua kolom wajib diisi.");
                return; 
            }

            if (name.length < 3 || name.length > 32) {
                alert("Nama lengkap harus memiliki 3 hingga 32 karakter.");
                return;
            }
            if (/\d/.test(name)) {
                alert("Nama lengkap tidak boleh mengandung angka.");
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert("Format email tidak valid. Contoh: nama@domain.com");
                return;
            }

            const phoneRegex = /^08\d{8,14}$/;
            if (!phoneRegex.test(phone)) {
                alert("Nomor handphone harus diawali 08, hanya berisi angka, dan memiliki panjang 10-16 digit.");
                return;
            }

            if (password.length < 8) {
                alert("Kata sandi minimal harus 8 karakter.");
                return;
            }

            if (password !== confirmPassword) {
                alert("Kata sandi dan konfirmasi kata sandi tidak cocok.");
                return;
            }
            alert("Pendaftaran berhasil!");
            window.location.href = "/html/login.html";
        });
    }
});

