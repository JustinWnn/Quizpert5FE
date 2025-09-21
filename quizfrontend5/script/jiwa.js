        const dobInput = document.getElementById('dob');
        const upInput = document.getElementById('uang-pertanggungan');
        const premiumDisplay = document.getElementById('premium-price');
        const checkoutLink = document.getElementById('checkout-link');

        let currentPremium = 0;

        function calculatePremium() {
            const dobValue = dobInput.value;
            const t = parseInt(upInput.value);

            if (!dobValue) {
                premiumDisplay.textContent = 'Rp 0';
                currentPremium = 0;
                return;
            }

            const lahir = new Date(dobValue);
            const hariIni = new Date();
            let umur = hariIni.getFullYear() - lahir.getFullYear();
            const bulan = hariIni.getMonth() - lahir.getMonth();
            if (bulan < 0 || (bulan === 0 && hariIni.getDate() < lahir.getDate())) {
                umur--;
            }

            let m = 0; 
            if (umur <= 30) {
                m = 0.002;
            } else if (umur > 30 && umur <= 50) {
                m = 0.004;
            } else if (umur > 50) {
                m = 0.01;
            }

            const totalPremi = m * t;
            
            currentPremium = totalPremi;
            premiumDisplay.textContent = 'Rp ' + totalPremi.toLocaleString('id-ID');
        }

        dobInput.addEventListener('input', calculatePremium);
        upInput.addEventListener('change', calculatePremium);

        checkoutLink.addEventListener('click', function(event) {
            event.preventDefault();
            
            const nama = document.getElementById('nama').value;
            if (!dobInput.value || !nama) {
                 alert('Silakan isi nama lengkap dan tanggal lahir untuk menghitung premi.');
                 return;
            }
             if (currentPremium <= 0) {
                alert('Premi belum terhitung. Pastikan semua data sudah terisi benar.');
                return;
            }
            
            window.location.href = `/html/bayar.html?premium=${currentPremium}`;
        });

        calculatePremium();