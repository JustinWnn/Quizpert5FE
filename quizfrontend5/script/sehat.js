// --- Elemen Input ---
        const dobInput = document.getElementById('dob');
        const radioMerokok = document.querySelectorAll('input[name="merokok"]');
        const radioHipertensi = document.querySelectorAll('input[name="hipertensi"]');
        const radioDiabetes = document.querySelectorAll('input[name="diabetes"]');
        
        // --- Elemen Tampilan & Link ---
        const premiumDisplay = document.getElementById('premium-price');
        const checkoutLink = document.getElementById('checkout-link');

        let currentPremium = 0;

        function calculatePremium() {
            const dobValue = dobInput.value;
            if (!dobValue) {
                premiumDisplay.textContent = 'Rp 0';
                currentPremium = 0;
                return;
            }

            // --- 1. Hitung Umur (u) ---
            const lahir = new Date(dobValue);
            const hariIni = new Date();
            let umur = hariIni.getFullYear() - lahir.getFullYear();
            const bulan = hariIni.getMonth() - lahir.getMonth();
            if (bulan < 0 || (bulan === 0 && hariIni.getDate() < lahir.getDate())) {
                umur--;
            }

            // --- 2. Tentukan Faktor Pengali Umur (m) ---
            let m = 0;
            if (umur <= 20) m = 0.1;
            else if (umur > 20 && umur <= 35) m = 0.2;
            else if (umur > 35 && umur <= 50) m = 0.25;
            else if (umur > 50) m = 0.4;

            // --- 3. Tentukan Faktor Risiko (k1, k2, k3) ---
            const k1 = parseInt(document.querySelector('input[name="merokok"]:checked').value);
            const k2 = parseInt(document.querySelector('input[name="hipertensi"]:checked').value);
            const k3 = parseInt(document.querySelector('input[name="diabetes"]:checked').value);

            // --- 4. Hitung Premi Total ---
            const P = 2000000; // Premi dasar
            const totalPremi = P + (m * P) + (k1 * 0.5 * P) + (k2 * 0.4 * P) + (k3 * 0.5 * P);
            
            currentPremium = totalPremi;
            premiumDisplay.textContent = 'Rp ' + totalPremi.toLocaleString('id-ID');
        }

        // --- Event Listeners ---
        dobInput.addEventListener('input', calculatePremium);
        radioMerokok.forEach(radio => radio.addEventListener('change', calculatePremium));
        radioHipertensi.forEach(radio => radio.addEventListener('change', calculatePremium));
        radioDiabetes.forEach(radio => radio.addEventListener('change', calculatePremium));

        checkoutLink.addEventListener('click', function(event) {
            event.preventDefault();
            
            const nama = document.getElementById('nama').value;
            if (!dobInput.value || !nama) {
                 alert('Silakan isi nama lengkap dan tanggal lahir untuk menghitung premi.');
                 return;
            }
             if (currentPremium <= 0) {
                alert('Premi belum terhitung. Pastikan tanggal lahir sudah benar.');
                return;
            }
            
            window.location.href = `/html/bayar.html?premium=${currentPremium}`;
        });